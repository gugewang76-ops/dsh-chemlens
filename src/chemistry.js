// RDKit runs locally. Never derive identity from a partial key or a numeric similarity.
export function structure(rd, text, draw = false) {
  if (!text || text.length > 180000) throw Error('结构为空或超长')
  let mol
  try {
    mol = rd.get_mol(text, JSON.stringify({ sanitize: true, removeHs: true }))
    if (!mol || !mol.is_valid()) throw Error('无法解析化学结构')
    if (mol.get_num_atoms() > 600) throw Error('结构超过 600 个原子')
    const inchi = mol.get_inchi()
    if (!inchi || !inchi.startsWith('InChI=1S/')) throw Error('无法生成标准 InChI')
    const key = rd.get_inchikey_for_inchi(inchi)
    if (!key) throw Error('无法生成完整结构标识符')
    const smiles = mol.get_smiles()
    const p = JSON.parse(mol.get_descriptors())
    const round = (v, d = 3) => (Number.isFinite(v) ? Number(v.toFixed(d)) : undefined)
    const data = {
      key,
      inchi,
      smiles,
      formula: inchi.split('/')[1],
      mw: round(p.amw),
      mass: round(p.exactmw, 6),
      logp: round(p.CrippenClogP),
      tpsa: round(p.tpsa),
      hbd: p.NumHBD,
      hba: p.NumHBA,
      rot: p.NumRotatableBonds,
      rings: p.NumRings,
      heavy: p.NumHeavyAtoms,
      unspecified: p.NumUnspecifiedAtomStereoCenters,
      source: 'RDKit ' + rd.version() + ' 本地结构计算',
    }
    if (draw) {
      const svg = mol.get_svg_with_highlights(
        JSON.stringify({
          width: 460,
          height: 265,
          clearBackground: false,
          bondLineWidth: 2.5,
          padding: 0.06,
          addStereoAnnotation: false,
        }),
      )
      if (
        !svg.includes('<svg') ||
        /<script|foreignObject|on[a-z]+=|href\s*=/i.test(svg.replaceAll('version=', ''))
      )
        throw Error('结构图格式无效')
      data.svg = svg.slice(svg.indexOf('<svg')).replaceAll('#000000', '#162F50')
    }
    return data
  } finally {
    mol?.delete()
  }
}
