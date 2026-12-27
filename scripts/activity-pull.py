"""Collect a small, version-checked ChEMBL subset. Only raw cache stays in workspace."""

from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from hashlib import sha256
from pathlib import Path
from urllib.parse import urlencode
import json
import os
import time
import requests

os.umask(0o077)
ROOT = Path(os.getenv("CHEMLENS_ACTIVITY_DIR", Path.home() / "workspace/dsh-chemlens/activities"))
VERSION = "ChEMBL_37"
CACHE = ROOT / VERSION
CACHE.mkdir(parents=True, exist_ok=True)
API = "https://www.ebi.ac.uk/chembl/api/data/"
EXAMPLES = {
    "CHEMBL50": "REFJWTPEDVJJIY-UHFFFAOYSA-N",
    "CHEMBL150": "IYRMWMYZSQPJKC-UHFFFAOYSA-N",
    "CHEMBL151": "IQPNAANSBPBGFQ-UHFFFAOYSA-N",
    "CHEMBL28": "KZNIFHPLKGYRTM-UHFFFAOYSA-N",
    "CHEMBL226335": "IKGXIBQEEMLURG-NVPNHPEKSA-N",
    "CHEMBL113": "RYYVLZVUVIJVGH-UHFFFAOYSA-N",
    "CHEMBL25": "BSYNRYMUTXBXSQ-UHFFFAOYSA-N",
    "CHEMBL521": "HEFNNWSXXWATRW-UHFFFAOYSA-N",
    "CHEMBL165": "LUKBXSAWLPMMSZ-OWOJBTEDSA-N",
    "CHEMBL140": "VFLDPWHFBUODDF-FCXRPNKRSA-N",
    "CHEMBL1431": "XZWYZXLIPXDOLR-UHFFFAOYSA-N",
    "CHEMBL112": "RZVAJINKPMORJF-UHFFFAOYSA-N",
    "CHEMBL9352": "FTVWIRXFELQLPI-ZDUSSCGKSA-N",
    "CHEMBL44": "TZBJGXHYKVUXJN-UHFFFAOYSA-N",
    "CHEMBL8145": "ZQSIJRDFPHDXIC-UHFFFAOYSA-N",
    "CHEMBL399121": "AIONOLUJZLIMTK-AWEZNQCLSA-N",
    "CHEMBL206452": "PFTAWBLQPZVEMU-UHFFFAOYSA-N",
    "CHEMBL8260": "FXNFHKRTJBSTCS-UHFFFAOYSA-N",
    "CHEMBL28626": "YXOLAZRVSSWPPT-UHFFFAOYSA-N",
}
COUNTS = {k: (240 if i == 0 else 128 if i <= 7 else 72) for i, k in enumerate(EXAMPLES)}
FIELDS = {
    "assay": "assay_chembl_id,confidence_score,assay_organism,assay_cell_type,assay_type",
    "document": "document_chembl_id,pubmed_id,doi,year",
    "target": "target_chembl_id,target_type,target_components,pref_name,organism",
    "molecule": "molecule_chembl_id,molecule_structures,pref_name",
}


def collect(url, fresh=False):
    name = url.split("/")[-1].split(".")[0] + "-" + sha256(url.encode()).hexdigest()[:20]
    p = CACHE / (name + ".json")
    if p.is_file() and not fresh:
        obj = json.loads(p.read_bytes())
        digest = obj.get("payload_sha256", obj["sha256"])
        if obj["url"] != url or sha256(json.dumps(obj["payload"]).encode()).hexdigest() != digest:
            raise RuntimeError(f"Cached response failed integrity check: {p}")
        return obj
    for attempt in range(6):
        try:
            r = requests.get(url, timeout=(12, 70), headers={"Accept": "application/json"})
            r.raise_for_status()
            j = r.json()
            if not isinstance(j, dict) or ("page_meta" not in j and "chembl_db_version" not in j):
                raise ValueError("Missing expected ChEMBL fields")
            data = dict(url=url, date=datetime.now(timezone.utc).isoformat(timespec="seconds"),
                        sha256=sha256(r.content).hexdigest(), payload=j)
            data["payload_sha256"] = sha256(json.dumps(j).encode()).hexdigest()
            p.with_suffix(".tmp").write_text(json.dumps(data, ensure_ascii=False), encoding="utf8")
            p.with_suffix(".tmp").replace(p)
            print("OK", name, len(r.content), url[:104], flush=True)
            return data
        except (requests.RequestException, ValueError) as e:
            print("Retry", name, attempt+1, str(e)[:160], flush=True)
            if getattr(getattr(e, "response", None), "status_code", None) in (400, 404) or attempt == 5:
                raise
            time.sleep(min(25, 2 ** (attempt+1)))


def page(entity, **params):
    return API + entity + ".json?" + urlencode(params, safe=",")


def extras(entity, ids):
    ids = sorted(set(ids) - {None, ""})
    key = entity + "_chembl_id"
    for i in range(0, len(ids), 80):
        group = ids[i:i+80]
        yield page(entity, **{key + "__in": ",".join(group)}, limit=len(group), only=FIELDS[entity])


def process(urls):
    failures = []
    result = {}
    with ThreadPoolExecutor(max_workers=3) as pool:
        jobs = {pool.submit(collect, url): url for url in urls}
        for job in as_completed(jobs):
            try:
                result[jobs[job]] = job.result()
            except Exception as e:
                failures.append(str(e)[:200])
    if failures:
        raise RuntimeError(f"Unable to retrieve {len(failures)} responses; rerun to resume. {failures}")
    return [result[url] for url in urls]


def main():
    status = collect(API + "status.json", fresh=True)["payload"]
    if status["chembl_db_version"] != VERSION:
        raise RuntimeError("The ChEMBL release changed. Review IDs and update the snapshot version.")
    molecules = process(list(extras("molecule", EXAMPLES)))[0]["payload"]["molecules"]
    keys = {m["molecule_chembl_id"]: m["molecule_structures"]["standard_inchi_key"] for m in molecules}
    if EXAMPLES != keys:
        raise RuntimeError("Molecule InChIKey mismatch")
    output = dict(version=VERSION, keys=EXAMPLES, pages={}, related={})
    urls = [page("activity", molecule_chembl_id=k, limit=n) for k, n in COUNTS.items()]
    pages = process(urls)
    rows = []
    for chembl, obj in zip(COUNTS, pages):
        data = obj["payload"]
        count = min(data["page_meta"]["total_count"], COUNTS[chembl])
        if len(data["activities"]) != count or count == 0:
            raise RuntimeError("Incomplete first page for " + chembl)
        ids = [r["activity_id"] for r in data["activities"]]
        if sorted(set(ids)) != ids:
            raise RuntimeError("Unexpected activity order for " + chembl)
        if not all(a["molecule_chembl_id"] == chembl for a in data["activities"]):
            raise RuntimeError("Scope mismatch for " + chembl)
        output["pages"][chembl] = obj
        rows.extend(data["activities"])
    urls = []
    for entity in ["document", "assay", "target"]:
        key = entity + "_chembl_id"
        urls += list(extras(entity, [r.get(key) for r in rows]))
    print("Activity records", len(rows), "Metadata requests", len(urls), flush=True)
    for r in process(urls):
        entity = r["url"].split("/")[-1].split(".")[0]
        output["related"].setdefault(entity, []).extend(r["payload"][entity+"s"])
    if collect(API + "status.json", fresh=True)["payload"]["chembl_db_version"] != VERSION:
        raise RuntimeError("The ChEMBL release changed during collection")
    for entity, items in output["related"].items():
        key = entity + "_chembl_id"
        missing = {r.get(key) for r in rows} - {None, ""} - {x[key] for x in items}
        if missing:
            raise RuntimeError(f"{entity} not found: {sorted(missing)}")
    (ROOT / "selected.json").write_text(json.dumps(output, ensure_ascii=False), encoding="utf8")
    print("Snapshot inputs saved under", ROOT)


if __name__ == "__main__":
    main()
