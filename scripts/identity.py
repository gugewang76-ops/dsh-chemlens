"""ChemLens 0.1 identity snapshot builder. Run from an external data workspace.
Only public IDs in the curated seed and ChEBI/UniChem are sent to PUG REST.
"""

import argparse, csv, datetime, gzip, hashlib, html, json, os, re, sys, time
from pathlib import Path
from collections import Counter, defaultdict

G = Path(__file__).resolve().parents[1]
SCRIPT = G / "scripts"
RAW = Path(os.environ.get("CHEMLENS_IDENTITY", ".")).resolve()
PUB = RAW / "pubchem"
PROPS = "Title,SMILES,InChI,InChIKey,MolecularFormula,MolecularWeight,ExactMass,XLogP,TPSA,HBondDonorCount,HBondAcceptorCount,RotatableBondCount,Charge,IUPACName"
URL = "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/{}/property/" + PROPS + "/JSON"
CAS_URL = "https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/compound/{}/JSON?heading=CAS"
CAS_CHECKS = {5793: "50-99-7", 5284452: "6151-25-3"}
CANDIDATES = 10752
SPECIAL = [
    5280343,
    5284452,
    5280863,
    5280445,
    5280443,
    5280805,
    2519,
    2244,
    3672,
    445154,
    969516,
    4091,
    1983,
    439246,
    5280961,
    5281708,
    72281,
    1203,
    5281605,
    5281670,
]
EXTRA = [
    6802,
    15600,
    33992,
    43415,
    47835,
    45713,
    36002,
    27881,
    50201,
    50202,
    17234,
    28748,
    31522,
    90,
    42255,
]


def dumps(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))


def sha(f):
    return hashlib.sha256(f.read_bytes()).hexdigest()


def chebi(file):
    with gzip.open(RAW / "chebi" / (file + ".tsv.gz"), "rt", encoding="utf8", newline="") as f:
        yield from csv.DictReader(f, delimiter="\t")


def clean(s):
    return html.unescape(re.sub(r"</?(?:i|sub|sup|em|small|b)>", "", s)).strip()


def uni(name):
    with gzip.open(RAW / "unichem" / (name + ".txt.gz"), "rt") as f:
        next(f)
        for row in f:
            first, second = row.strip().split("\t")
            yield first, second


def valid_cas(code):
    return bool(re.fullmatch(r"[1-9]\d{1,6}-\d\d-\d", code)) and sum(
        (i + 1) * int(s) for i, s in enumerate(code.replace("-", "")[-2::-1])
    ) % 10 == int(code[-1])


def shortlist():
    """Collect unambiguous mappings for curated entries, rank by cross-references."""
    chembls = defaultdict(set)
    cids = defaultdict(set)
    for cmbl, cb in uni("src1src7"):
        chembls[cb].add(cmbl)
    for cb, cid in uni("src7src22"):
        if cid.isdigit():
            cids[cb].add(int(cid))
    records = {}
    for row in chebi("compounds"):
        cb = row["chebi_accession"]
        if len(cids.get(cb, ())) != 1 or row["status_id"] not in ("1", "3") or row["parent_id"]:
            continue
        key = int(row["id"])
        if row["stars"] != "3" and key not in EXTRA:
            continue
        cid = next(iter(cids[cb]))
        nm = clean(row["name"])
        if not nm or len(nm) > 140 or "*" in nm:
            continue
        r = {"cid": cid, "chebi": cb, "name": nm, "ascii": clean(row["ascii_name"]), "rank": 0}
        if len(chembls[cb]) == 1:
            r["chembl"] = next(iter(chembls[cb]))
        records[key] = r
    for row in chebi("chemical_data"):
        key = int(row["compound_id"])
        if key not in records or row["status_id"] not in ("1", "3") or not row["structure_id"]:
            continue
        if not row["mass"] or not (10 <= float(row["mass"]) <= 1400):
            continue
        records[key].update(sid=int(row["structure_id"]), weight=float(row["mass"]), formula=row["formula"])
    cas_map = defaultdict(set)
    for row in chebi("database_accession"):
        key = int(row["compound_id"])
        if key not in records or row["status_id"] not in ("1", "3"):
            continue
        if row["type"] == "CAS" and valid_cas(row["accession_number"]):
            cas_map[key].add(row["accession_number"])
        records[key]["rank"] += 1 if row["type"] == "CITATION" else 2
    for key, row in records.items():
        if len(cas_map[key]) == 1:
            row["cas"] = next(iter(cas_map[key]))
        row["rank"] += 9 * int("chembl" in row) + 15 * int("cas" in row) + 5 * int(len(row["name"]) < 28)
    bycid = defaultdict(list)
    for k, row in records.items():
        if row.get("sid"):
            bycid[row["cid"]].append(row)
    merged = {cid: rr[0] for cid, rr in bycid.items() if len(rr) == 1}
    for row in records.values():
        if row.get("sid") and int(row["chebi"][6:]) in EXTRA:
            merged[row["cid"]] = row
    priority = list(dict.fromkeys(SPECIAL + [records[k]["cid"] for k in EXTRA if k in records]))
    order = list(dict.fromkeys(priority + sorted(merged, key=lambda c: (-merged[c]["rank"], c))))[
        :CANDIDATES
    ]
    print("Selected", len(order), "candidates from", len(merged), "mapped records")
    return [merged.get(cid, {"cid": cid}) for cid in order]


def fetch(ids):
    """Request compact batches, keep raw replies and a replay manifest outside git."""
    import requests

    session = requests.Session()
    session.headers.update({"User-Agent": "ChemLens/0.1.0 (public chemical ID lookup; ChEBI 258)"})
    PUB.mkdir(exist_ok=True)
    failed = []
    for off in range(0, len(ids), 112):
        batch = ids[off : off + 112]
        url = URL.format(",".join(map(str, batch)))
        out = PUB / (hashlib.sha256(url.encode()).hexdigest()[:16] + ".json")
        if out.is_file():
            continue
        for attempt in range(4):
            time.sleep([0.55, 3, 9, 25][attempt])
            try:
                response = session.get(url, timeout=(10, 35))
                response.raise_for_status()
                data = response.json()["PropertyTable"]["Properties"]
                assert set(x["CID"] for x in data) == set(batch)
                temp = out.with_suffix(".part")
                temp.write_bytes(response.content)
                temp.replace(out)
                print("batch", off, "count", len(data), "bytes", len(response.content), flush=True)
                break
            except Exception as exc:
                print("retry", off, str(exc)[:94], flush=True)
        else:
            failed += batch
    print("Unretrieved", len(failed))
    if failed:
        raise RuntimeError("Incomplete PubChem batches; resume fetch before building")


def verify_cas_snapshots(download=False):
    """Two manually reviewed public cross-references. Never generalize across related structures."""
    for cid, code in CAS_CHECKS.items():
        path = RAW / f"cas-{cid}.json"
        if download and not path.exists():
            import requests

            time.sleep(1)
            response = requests.get(CAS_URL.format(cid), timeout=60)
            response.raise_for_status()
            response.json()
            path.write_bytes(response.content)
        data = json.loads(path.read_bytes())["Record"]
        assert data["RecordNumber"] == cid
        sections = data["Section"][0]["Section"][0]["Section"]
        heading = next(s for s in sections if s["TOCHeading"] == "CAS")
        supporting_refs = {
            info["ReferenceNumber"]
            for info in heading["Information"]
            if code in {v["String"] for v in info["Value"].get("StringWithMarkup", [])}
        }
        assert valid_cas(code) and len(supporting_refs) >= 2


def main():
    if not __debug__:
        raise RuntimeError("Run without -O so all verification assertions are enabled")
    p = argparse.ArgumentParser()
    p.add_argument("action", choices=["fetch", "build", "check"])
    a = p.parse_args()
    if a.action == "fetch":
        records = shortlist()
        (RAW / "candidates.json").write_text(dumps(records))
        fetch([r["cid"] for r in records])
        fill_fetch()
        verify_cas_snapshots(download=True)
    elif a.action == "build":
        build(shortlist())
    else:
        check()


CURATED = {
    "daidzin": 42202,
    "genistin": 27514,
    "isoquercitrin": 68352,
    "epicatechin gallate": 70255,
    "hyperoside": 67486,
    "cyanidin": 27843,
    "protocatechuic acid": 36062,
    "p-coumaric acid": 36090,
    "xanthotoxin": 18358,
    "aloe-emodin": 2607,
    "arbutin": 18305,
    "glycyrrhizic acid": 15939,
    "ginsenoside Rg3": 67991,
    "AMP": 16027,
    "GMP": 17345,
    "4-aminobutyric acid": 16865,
    "stearic acid": 28842,
    "lauric acid": 30805,
    "palmitic acid": 15756,
    "eicosapentaenoic acid": 28364,
    "cyanocobalamin": 17439,
    "cholecalciferol": 28940,
    "ergocalciferol": 28934,
    "isopropanol": 17824,
    "tetrahydrofuran": 26911,
    "lactic acid": 78320,
    "calcium chloride": 3312,
    "tris(hydroxymethyl)aminomethane": 9754,
    "doxorubicin hydrochloride": 31522,
    "penicillin G": 18208,
    "indomethacin": 49662,
    "glibenclamide": 5441,
    "docetaxel": 4672,
    "imatinib mesylate": 31690,
    "rapamycin": 9168,
    "tacrolimus": 61049,
    "artemisinin": 223316,
}
# PubChem CIDs to verify against ChEBI by full InChIKey, when UniChem has no link.
CHECK = {
    45713: 445154,
    28157: 68071,
    310312: 638278,
    17488: 5280460,
    27616: 6199,
    38167: 10639,
    15318: 1188,
    27226: 1175,
    17151: 6912,
    17315: 439213,
    4178: 94715,
    36005: 445580,
    50211: 445354,
    22470: 14985,
    40968: 5281224,
    38472: 6342,
    37926: 18730,
    48923: 12560,
    50845: 54671203,
    27902: 54675776,
    7731: 4583,
    40303: 53232,
    7772: 4594,
    5118: 3386,
    10033: 54678486,
    45863: 36314,
    68478: 6442177,
}
# Selected ChEMBL v37 mappings, verified against the full Standard InChIKey.
TARGET_KEYS = {
    5280343: ("CHEMBL50", "REFJWTPEDVJJIY-UHFFFAOYSA-N"),
    5280863: ("CHEMBL150", "IYRMWMYZSQPJKC-UHFFFAOYSA-N"),
    5280445: ("CHEMBL151", "IQPNAANSBPBGFQ-UHFFFAOYSA-N"),
    5280443: ("CHEMBL28", "KZNIFHPLKGYRTM-UHFFFAOYSA-N"),
    5280805: ("CHEMBL226335", "IKGXIBQEEMLURG-NVPNHPEKSA-N"),
    2519: ("CHEMBL113", "RYYVLZVUVIJVGH-UHFFFAOYSA-N"),
    2244: ("CHEMBL25", "BSYNRYMUTXBXSQ-UHFFFAOYSA-N"),
    3672: ("CHEMBL521", "HEFNNWSXXWATRW-UHFFFAOYSA-N"),
    445154: ("CHEMBL165", "LUKBXSAWLPMMSZ-OWOJBTEDSA-N"),
    969516: ("CHEMBL140", "VFLDPWHFBUODDF-FCXRPNKRSA-N"),
    4091: ("CHEMBL1431", "XZWYZXLIPXDOLR-UHFFFAOYSA-N"),
    1983: ("CHEMBL112", "RZVAJINKPMORJF-UHFFFAOYSA-N"),
    439246: ("CHEMBL9352", "FTVWIRXFELQLPI-ZDUSSCGKSA-N"),
    5280961: ("CHEMBL44", "TZBJGXHYKVUXJN-UHFFFAOYSA-N"),
    5281708: ("CHEMBL8145", "ZQSIJRDFPHDXIC-UHFFFAOYSA-N"),
    72281: ("CHEMBL399121", "AIONOLUJZLIMTK-AWEZNQCLSA-N"),
    1203: ("CHEMBL206452", "PFTAWBLQPZVEMU-UHFFFAOYSA-N"),
    5281605: ("CHEMBL8260", "FXNFHKRTJBSTCS-UHFFFAOYSA-N"),
    5281670: ("CHEMBL28626", "YXOLAZRVSSWPPT-UHFFFAOYSA-N"),
}


def local_labels():
    label_index = defaultdict(list)
    records = {}
    for row in chebi("compounds"):
        if row["status_id"] not in ("1", "3") or row["parent_id"]:
            continue
        key = int(row["id"])
        if row["stars"] != "3" and key not in EXTRA:
            continue
        records[key] = {
            "chebi": row["chebi_accession"],
            "name": clean(row["name"]),
            "ascii": row["ascii_name"],
        }
        label_index[row["ascii_name"].casefold()].append(key)
    labels = {}
    for line in (SCRIPT / "identity-labels.txt").read_text().splitlines():
        english, zh, *aliases = line.split("|")
        keys = label_index[english.casefold()] if english not in CURATED else [CURATED[english]]
        if len(keys) != 1 or keys[0] not in records:
            continue
        k = keys[0]
        if k not in labels:
            labels[k] = records[k] | {"zh": zh, "aliases": [english] + aliases}
        else:
            labels[k]["aliases"] += [english] + aliases
    chems = defaultdict(set)
    cids = defaultdict(set)
    for cmbl, cb in uni("src1src7"):
        chems[int(cb[6:])].add(cmbl)
    for cb, cid in uni("src7src22"):
        cids[int(cb[6:])].add(int(cid))
    cass = defaultdict(set)
    for row in chebi("database_accession"):
        if row["type"] == "CAS" and row["status_id"] in ["1", "3"] and valid_cas(row["accession_number"]):
            cass[int(row["compound_id"])].add(row["accession_number"])
    for k, x in labels.items():
        if len(cass[k]) == 1:
            x["cas"] = next(iter(cass[k]))
        if len(chems[k]) == 1:
            x["chembl"] = next(iter(chems[k]))
        if k in CHECK:
            x["cid"] = CHECK[k]
        elif cids[k]:
            x["cid"] = min(cids[k])
    return {r["cid"]: r for k, r in labels.items() if "cid" in r}


def fill_fetch():
    labels = local_labels()
    candidates = json.loads((RAW / "candidates.json").read_text())
    more = list(sorted(labels.keys() - set(r["cid"] for r in candidates)))
    print("Label count", len(labels), "additional", len(more))
    fetch(more)


# Regression fixtures for structurally verified salt/hydrate pairs.
PARENTS = {5284452: (5280343, "二水合物"), 14219: (4091, "盐酸盐"), 443939: (31703, "盐酸盐")}
USED_FILES = ["compounds", "chemical_data", "database_accession", "structures", "names", "status"]


def safe_alias(s):
    return (
        len(s) <= 90
        and len(s) > 2
        and not re.search(
            r"[\x00-\x1F<>{}]|^[-+=@#]|^CAS\b|^CHEM(BL|BI)\b|^\d{2,7}-\d\d-\d$|^\d+$", s, re.I
        )
    )


def fingerprint(path):
    return {"path": str(path.relative_to(RAW)), "size": path.stat().st_size, "sha256": sha(path)}


def curated_records(records):
    labels = local_labels()
    cids = set(r["cid"] for r in records)
    for r in records:
        if r["cid"] in labels:
            r.update(labels[r["cid"]])
    add = [labels[cid] for cid in sorted(labels.keys() - cids)]
    records = records[: len(SPECIAL)] + add + records[len(SPECIAL) :]
    records.sort(key=lambda r: 0 if r["cid"] in SPECIAL else 1 if r.get("zh") else 2)
    records[1].update(
        zh="槲皮素二水合物",
        name="Quercetin dihydrate",
        aliases=["二水合槲皮素", "槲皮素二水合物", "槲皮素二水合物（结晶水）"],
        cas="6151-25-3",
    )
    bycb = {r["chebi"]: r for r in records if r.get("chebi")}
    for x in chebi("structures"):
        if x["default_structure"] != "true" or x["status_id"] not in ("1", "3"):
            continue
        cb = "CHEBI:" + x["compound_id"]
        if cb in bycb:
            bycb[cb]["key"] = x["standard_inchi_key"]
            bycb[cb]["chsmiles"] = x["smiles"]
    aliases = defaultdict(list)
    for x in chebi("names"):
        cb = "CHEBI:" + x["compound_id"]
        if cb not in bycb or x["type"] != "SYNONYM" or x["status_id"] != "1" or x["language_code"] != "en":
            continue
        s = clean(x["ascii_name"] or x["name"])
        if safe_alias(s):
            aliases[cb].append(s)
    for cb, rr in bycb.items():
        rr["extra_aliases"] = sorted(set(aliases[cb]), key=lambda s: (len(s), s.casefold(), s))
    return records


def raw_responses(records, first):
    cids = [r["cid"] for r in records]
    assert set(first) <= set(cids)
    extra = sorted(set(cids) - set(first))
    props = {}
    used = []
    for ids in [first, extra]:
        for off in range(0, len(ids), 112):
            batch = ids[off : off + 112]
            url = URL.format(",".join(map(str, batch)))
            path = PUB / (hashlib.sha256(url.encode()).hexdigest()[:16] + ".json")
            used.append(fingerprint(path))
            pp = json.loads(path.read_bytes())["PropertyTable"]["Properties"]
            if set(p["CID"] for p in pp) != set(batch):
                raise ValueError("Incomplete response " + str(path))
            for p in pp:
                props[p["CID"]] = p
    return props, used


def name_for(r, p):
    result = {
        5280343: "Quercetin",
        5284452: "Quercetin dihydrate",
        5280863: "Kaempferol",
        5280445: "Luteolin",
        5280443: "Apigenin",
        5280805: "Rutin",
        2519: "Caffeine",
        2244: "Aspirin",
        3672: "Ibuprofen",
        445154: "trans-Resveratrol",
        969516: "Curcumin",
        4091: "Metformin",
        1983: "Acetaminophen",
        439246: "(S)-Naringenin",
        5280961: "Genistein",
        5281708: "Daidzein",
        72281: "(S)-Hesperetin",
        1203: "Catechin",
        5281605: "Baicalein",
        5281670: "Morin",
    }.get(p["CID"], r["name"])
    if len(result) > 1 and result[0].islower() and result.isascii() and result[1].isalpha():
        return result[0].upper() + result[1:]
    return result


def make_row(r, p):
    from rdkit import Chem

    cid = p["CID"]
    k = p.get("InChIKey", "")
    if not re.fullmatch(r"[A-Z]{14}-[A-Z]{10}-[A-Z]", k):
        return "no_key"
    if r.get("chebi") and k != r.get("key"):
        return "key_mismatch"
    if cid in TARGET_KEYS:
        chem, expected = TARGET_KEYS[cid]
        assert k == expected and (not r.get("chembl") or r["chembl"] == chem)
        r["chembl"] = chem
    if not r.get("name"):
        return "missing_name"
    mol = Chem.MolFromSmiles(p.get("SMILES", ""))
    if not mol or Chem.MolToInchiKey(mol) != k or Chem.InchiToInchiKey(p.get("InChI", "")) != k:
        return "smiles_or_inchi_mismatch"
    if not all(p.get(x) for x in ("MolecularWeight", "MolecularFormula", "ExactMass")):
        return "no_formula"
    name = name_for(r, p)
    row = {"name": name}
    for field in ["zh", "cid", "cas", "chembl", "chebi"]:
        if r.get(field):
            row[field] = r[field]
    aliases = (
        r.get("aliases", [])
        + [p.get("Title", ""), r["name"], r.get("ascii", "")]
        + r.get("extra_aliases", [])
    )
    seen = {name.casefold(), row.get("zh", "").casefold()}
    row["aliases"] = []
    for alias in aliases:
        alias = alias.strip()
        if alias.casefold() in seen or len(alias) > 128 or not alias or alias == p.get("IUPACName"):
            continue
        if re.search(r"[\x00-\x1F<>]|^[+=@]|^(?:CHEMBL|CID|CHEBI:?)\s*\d+$", alias, re.I):
            continue
        seen.add(alias.casefold())
        row["aliases"].append(alias)
        if len(row["aliases"]) >= 12:
            break
    row.update(
        key=k,
        smiles=p["SMILES"],
        inchi=p["InChI"],
        formula=p["MolecularFormula"],
        mw=float(p["MolecularWeight"]),
        mass=float(p["ExactMass"]),
    )
    for q, t in [
        ("IUPACName", "iupac"),
        ("XLogP", "logp"),
        ("TPSA", "tpsa"),
        ("HBondDonorCount", "hbd"),
        ("HBondAcceptorCount", "hba"),
        ("RotatableBondCount", "rot"),
        ("Charge", "charge"),
    ]:
        if p.get(q) is not None:
            row[t] = p[q]
    row["source"] = "PubChem · ChEBI · UniChem" if row.get("chebi") else "PubChem"
    if row.get("chebi") and int(row["chebi"][6:]) in CHECK:
        row["source"] = "PubChem · ChEBI" + (
            " · ChEMBL" if cid in TARGET_KEYS else " · UniChem" if "chembl" in row else ""
        )
    if "." in row["smiles"]:
        row["form"] = "多组分"
    if r.get("chsmiles") and r["chsmiles"] != p["SMILES"]:
        cmol = Chem.MolFromSmiles(r["chsmiles"])
        if cmol is not None and Chem.MolToInchiKey(cmol) == k:
            row["altSmiles"] = r["chsmiles"]
    return row


def link_forms(rows):
    """Match a known external component only if the retained fragment has the complete parent key.
    Require an independent name or IUPAC indicator; never neutralize arbitrary structures.
    """
    from rdkit import Chem

    bykey = {r["key"]: r for r in rows}
    components = {
        "Cl": ("hydrochloride", "盐酸盐"),
        "Br": ("hydrobromide", "氢溴酸盐"),
        "O": ("hydrate", "水合物"),
        "CS(=O)(=O)O": ("methanesulfonate", "甲磺酸盐"),
    }
    for row in rows:
        pieces = row["smiles"].split(".")
        if len(pieces) < 2:
            continue
        main = [part for part in pieces if part not in components]
        if len(main) != 1 or len(main[0]) < 5:
            continue
        rest = [part for part in pieces if part != main[0]]
        if not rest or len(set(rest)) != 1:
            continue
        en, zh = components[rest[0]]
        if en not in (row["name"] + " " + row.get("iupac", "")).lower():
            continue
        mol = Chem.MolFromSmiles(main[0])
        if not mol or Chem.GetFormalCharge(mol) != 0:
            continue
        parent = bykey.get(Chem.MolToInchiKey(mol))
        if not parent or parent is row:
            continue
        if rest[0] == "O" and len(rest) <= 10:
            zh = "一二三四五六七八九十"[len(rest) - 1] + zh
        row.update(parent=parent["key"], form=zh)
        parent["form"] = "母体"


def apply_extra_labels(rows):
    bycid = {r["cid"]: r for r in rows}
    for line in (SCRIPT / "identity-zh.txt").read_text(encoding="utf8").splitlines():
        cid, name, zh, *extras = line.split("|")
        r = bycid[int(cid)]
        if r["name"] != name or "zh" in r:
            raise ValueError(f"Chinese name requires review: {line}")
        r["zh"] = zh
        r["aliases"] = list(dict.fromkeys(extras + r["aliases"]))[:12]
    bycid[5793]["form"] = "D 型吡喃环，异头构型未指定"
    bycid[5793]["extraCas"] = [CAS_CHECKS[5793]]
    bycid[5793]["extraCasSource"] = CAS_URL.format(5793)
    bycid[5284452]["casSource"] = CAS_URL.format(5284452)


def verify(rows):
    from rdkit import Chem

    assert len(rows) >= 5000
    assert len({r["key"] for r in rows}) == len(rows)
    assert len({r["cid"] for r in rows}) == len(rows)
    index = {r["cid"]: r for r in rows}
    for cid, (cm, key) in TARGET_KEYS.items():
        assert index[cid]["chembl"] == cm and index[cid]["key"] == key, (cid, cm, key)
    for cid, (parent, label) in PARENTS.items():
        assert index[cid]["parent"] == index[parent]["key"] and index[cid]["form"] == label
    bykey = {r["key"]: r for r in rows}
    aliases = defaultdict(set)
    for r in rows:
        assert r["mw"] > 0 and r["mass"] > 0 and r["formula"]
        if "cas" in r:
            assert valid_cas(r["cas"])
        if "chembl" in r:
            assert re.fullmatch(r"CHEMBL\d+", r["chembl"])
        if "chebi" in r:
            assert re.fullmatch(r"CHEBI:\d+", r["chebi"])
        for a in [r["name"], r.get("zh", ""), *r["aliases"]]:
            if a:
                aliases[a.casefold()].add(r["cid"])
        if "parent" in r:
            base = bykey[r["parent"]]
            assert base["form"] == "母体" and "parent" not in base
            fragments = Chem.GetMolFrags(Chem.MolFromSmiles(r["smiles"]), asMols=True)
            assert base["key"] in [Chem.MolToInchiKey(m) for m in fragments]
    for word, cid in [
        ("葡萄糖", 5793),
        ("Glucose", 5793),
        ("槲皮素", 5280343),
        ("quercetin", 5280343),
        ("咖啡因", 2519),
        ("Caffeine", 2519),
        ("阿司匹林", 2244),
        ("乙酰水杨酸", 2244),
        ("Aspirin", 2244),
        ("山奈酚", 5280863),
        ("山柰酚", 5280863),
        ("芦丁", 5280805),
        ("Rutin", 5280805),
        ("盐酸二甲双胍", 14219),
        ("EGCG", 65064),
    ]:
        assert aliases[word.casefold()] == {cid}, (word, aliases[word.casefold()])
    for word in ["儿茶素", "白藜芦醇", "柚皮素"]:
        assert len(aliases[word]) >= 2
    assert index[5793]["cas"] == "2280-44-6" and index[5793]["extraCas"] == ["50-99-7"]
    assert index[5284452]["cas"] == "6151-25-3"


def metrics(rows):
    return {
        k: sum(k in r for r in rows)
        for k in [
            "cid",
            "chebi",
            "chembl",
            "cas",
            "extraCas",
            "zh",
            "key",
            "smiles",
            "iupac",
            "formula",
            "logp",
            "tpsa",
            "hbd",
            "hba",
            "rot",
            "parent",
        ]
    }


def build(records):
    import rdkit
    from rdkit import RDLogger

    RDLogger.DisableLog("rdApp.warning")
    verify_cas_snapshots()
    csv.field_size_limit(10000000)
    first = [r["cid"] for r in records]
    records = curated_records(records)
    props, used = raw_responses(records, first)
    rows = []
    seen = set()
    rejected = []
    for r in records:
        p = props[r["cid"]]
        row = make_row(r, p)
        if type(row) == dict and row["key"] in seen:
            row = "duplicate_key"
        if type(row) != dict:
            rejected.append(
                [row, r.get("chebi"), r.get("name"), r.get("zh"), r["cid"], r.get("key"), p.get("InChIKey")]
            )
            continue
        rows.append(row)
        seen.add(row["key"])
    with (RAW / "rejected.json").open("w") as f:
        json.dump(rejected, f, ensure_ascii=False, indent=1)
    print("excluded", Counter(e[0] for e in rejected))
    link_forms(rows)
    apply_extra_labels(rows)
    print("metrics", metrics(rows))
    verify(rows)
    files = [fingerprint(RAW / "chebi" / (n + ".tsv.gz")) for n in USED_FILES]
    files.extend(fingerprint(RAW / "unichem" / (n + ".txt.gz")) for n in ["src7src22", "src1src7"])
    files.extend(used)
    files.extend(fingerprint(RAW / f"cas-{cid}.json") for cid in CAS_CHECKS)
    stamp = (
        datetime.datetime.fromtimestamp(
            max((RAW / u["path"]).stat().st_mtime for u in used),
            datetime.timezone(datetime.timedelta(hours=8)),
        )
        .date()
        .isoformat()
    )
    text = dumps(rows) + "\n"
    metadata = {
        "version": "0.1.0",
        "snapshot": stamp,
        "count": len(rows),
        "fields": metrics(rows),
        "sources": ["ChEBI 258", "UniChem 2026-12-26", "PubChem PUG REST", "ChEMBL 37"],
        "tool": "RDKit " + rdkit.__version__,
        "checked": len(records),
        "skipped": dict(Counter(e[0] for e in rejected)),
        "sha256": hashlib.sha256(text.encode()).hexdigest(),
        "inputs": files,
        "labels_sha256": sha(SCRIPT / "identity-labels.txt"),
        "extra_labels_sha256": sha(SCRIPT / "identity-zh.txt"),
    }
    for file, content in [
        ("compounds.json", text),
        ("identity-meta.json", json.dumps(metadata, ensure_ascii=False, indent=2) + "\n"),
    ]:
        destination = G / "data" / file
        stage = destination.with_suffix(".tmp")
        stage.write_bytes(content.encode())
        stage.replace(destination)
    print(len(rows), "compounds", metadata["sha256"])


def check():
    import rdkit
    from rdkit import Chem, RDLogger

    RDLogger.DisableLog("rdApp.warning")
    meta = json.loads((G / "data/identity-meta.json").read_text())
    path = G / "data/compounds.json"
    rows = json.loads(path.read_bytes())
    assert sha(path) == meta["sha256"]
    assert len(rows) == meta["count"] and metrics(rows) == meta["fields"]
    assert sha(SCRIPT / "identity-labels.txt") == meta["labels_sha256"]
    assert sha(SCRIPT / "identity-zh.txt") == meta["extra_labels_sha256"]
    verify(rows)
    for r in rows:
        assert Chem.InchiToInchiKey(r["inchi"]) == r["key"]
        for tag in ["smiles", "altSmiles"]:
            if r.get(tag):
                assert Chem.MolToInchiKey(Chem.MolFromSmiles(r[tag])) == r["key"]
    print("Verified", len(rows), "rows with RDKit", rdkit.__version__, metrics(rows))


if __name__ == "__main__":
    main()
