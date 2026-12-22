import assert from 'node:assert/strict'

export const vocabulary = {
  areas: ['RSI Fundamentals', 'Harness RSI', 'Model RSI', 'Meta-RSI', 'Model–Harness Co-Evolution'],
  methods: [
    'Self-distillation', 'OPD', 'Self-OPD', 'Self-generated data', 'Self-rewarding',
    'Preference learning', 'SFT', 'RL', 'GRPO', 'Adaptive curriculum', 'Direct weight editing',
    'Harness optimization', 'Meta-optimization', 'Co-evolution', 'Evaluation', 'Theory'
  ],
  code: ['Inspected', 'Partial', 'Placeholder', 'Linked', 'Not verified'],
  evidence: ['Author-reported', 'Formal argument', 'Independently reproduced', 'Research hypothesis', 'Not verified']
}

// Permit spelling variants such as Qwen3 8B and Qwen3-8B. Keep version digits and decimals.
const normalize = s => s.toLowerCase().replace(/[ -]/g, '')
  .replace(/claude(?=opus|sonnet|fable)/g, '').replace(/terminalbenchv(?=\d)/g, 'terminalbench')

// Prefer the experimental setup and baseline descriptions over incidental mentions.
export function labelSection(sections, label) {
  return [10, 11, 8, 12, 9, 1].find(i => normalize(sections[i]).includes(normalize(label)))
}

export function checkFacets(p, sections) {
  const f = p.facets
  for (const key of ['areas', 'methods', 'models', 'benchmarks']) {
    const values = f[key]
    assert(Array.isArray(values) && values.every(v => typeof v === 'string' && v && v === v.trim()), p.id)
    assert.equal(new Set(values.map(normalize)).size, values.length, `Duplicate ${key} in ${p.id}`)
  }
  for (const [key, allowed] of Object.entries(vocabulary)) {
    const values = ['areas', 'methods'].includes(key) ? f[key] : [f[key]]
    assert(values.length && values.every(v => allowed.includes(v)), `Invalid ${key} in ${p.id}`)
  }
  if (f.methods.includes('GRPO')) assert(f.methods.includes('RL'), p.id)
  if (f.methods.includes('Self-OPD')) assert(f.methods.includes('OPD') && f.methods.includes('Self-distillation'), p.id)
  if (f.code !== 'Not verified') assert(p.code_url || p.project_repo_url || p.artifact_url, `Missing artifact for ${p.id}`)
  assert.equal(f.evidence === 'Independently reproduced', p.independent_replication, p.id)
  if (p.independent_replication) {
    assert.match(p.replication_url, /^https:\/\//, p.id)
    assert.notEqual(p.reproduction_status, 'Not run', p.id)
  }

  // Search the full title, method, contributions, setup, baselines and results.
  // Whether the name belongs to a focal experiment still requires editorial review.
  for (const label of [...f.models, ...f.benchmarks]) {
    assert(labelSection(sections, label), `Missing review support for ${label} in ${p.note_path}`)
  }
}

export function statistics(papers) {
  const rows = []
  for (const [key, options] of Object.entries(vocabulary)) {
    const values = papers.flatMap(p => p.facets[key])
    for (const option of options) {
      const count = values.filter(value => value === option).length
      const label = { areas: 'Research area', methods: 'Method', code: 'Code status', evidence: 'Evidence' }[key]
      rows.push(`| ${label} | ${option} | ${count} |`)
    }
  }
  const years = Map.groupBy(papers, p => p.year)
  for (const [year, entries] of years) rows.push(`| First public year | ${year} | ${entries.length} |`)
  return `<details>
<summary><strong>Collection statistics</strong></summary>

Each paper counts once per label. Research areas and methods overlap. A zero means no admitted record has that label in this collection.

| Dimension | Label | Papers |
| --- | --- | ---: |
${rows.join('\n')}

</details>`
}
