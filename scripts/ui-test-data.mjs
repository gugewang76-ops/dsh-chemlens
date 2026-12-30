// Network fixtures are restricted to the isolated browser test and not shipped.
import { readFileSync } from 'node:fs'
export function makeFixture() {
  const m = JSON.parse(readFileSync('data/compounds.json')).find((m) => m.chembl === 'CHEMBL1140')
  const hit = {
    match: m,
    candidates: [m],
    row: 1,
    input: 'QA',
    status: 'confirmed',
    reason: 'UI fixture',
    kind: 'name',
  }
  const raw = {
    rows: [
      {
        chembl: m.chembl,
        id: '92001',
        targetId: 'CHEMBL1',
        assay: 'CHEMBL2',
        assayType: 'B',
        target: 'Test',
        standardType: 'Kd',
        value: '1',
        relation: '=',
        unit: 'nM',
      },
    ],
    offset: 0,
    partial: true,
    metadataPartial: true,
    total: 2,
    nextOffset: 1,
    annotationId: 'test-page',
  }
  const full = {
    ...raw,
    annotationId: undefined,
    metadataPartial: false,
    rows: raw.rows.map((r) => ({ ...r, confidence: 9, uniprot: 'P12345', targetType: 'SINGLE PROTEIN' })),
  }
  return { m, hit, raw, full }
}
