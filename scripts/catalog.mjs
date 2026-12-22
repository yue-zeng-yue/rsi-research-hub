import assert from 'node:assert/strict'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { checkFacets, statistics } from './facets.mjs'
import { library } from './library/build.mjs'
import { bibliography, indexTables } from './publications.mjs'

const read = file => readFileSync(file, 'utf8')
const papers = JSON.parse(read('data/papers.json')).sort((a, b) => b.date.localeCompare(a.date))
const headings = text => [...text.matchAll(/^## (?:\d+\. )?(.+)$/gm)].map(m => m[1])
const fields = headings(read('templates/paper-review.md'))
const latest = readdirSync('data').filter(f => /^incremental-review-\d{4}-\d\d-\d\d\.json$/.test(f)).sort().at(-1)
const ledger = JSON.parse(read('data/' + latest))
const date = ledger.review_date
const count = papers.length
const reproduced = papers.filter(p => p.independent_replication).length

function unique(values, label) {
  assert.equal(new Set(values).size, values.length, 'Duplicate ' + label)
}

for (const key of ['id', 'paper_url', 'reviewed_version_url', 'note_path', 'citation_key']) {
  unique(papers.map(p => p[key]), key)
}
unique(papers.filter(p => p.doi).map(p => p.doi.toLowerCase()), 'DOI')
// Some reviews preserve typeset names alongside the arXiv transcription.
const titleKey = s => s.toLowerCase().replaceAll('ö', 'oe').replace(/[^\p{L}\p{N}]/gu, '')
assert.equal(fields.length, 15)
assert.equal(latest, `incremental-review-${date}.json`)
assert.equal(ledger.reviewed_count, count, 'Latest ledger count')
assert(date >= papers.map(p => p.review_date).sort().at(-1), 'Missing review ledger')

for (const p of papers) {
  const id = p.id
  assert.match(p.citation_key, /^[a-zA-Z][a-zA-Z0-9_.:-]*$/, id)
  assert(p.title && p.venue && p.authors.length && p.authors.every(a => a.trim()), id)
  assert.match(id, /^[a-z0-9-]+$/)
  assert.equal(p.status, 'primary-full-text-reviewed', id)
  assert.equal(typeof p.independent_replication, 'boolean', id)
  assert(p.reproduction_status && Array.isArray(p.source_sections) && p.source_sections.length &&
    p.source_sections.every(s => s.trim()) && p.evidence_boundary && p.taxonomy, id)
  for (const day of [p.date, p.review_date]) assert.equal(new Date(day).toISOString().slice(0, 10), day, id)
  assert(p.date <= p.review_date && p.year === Number(p.date.slice(0, 4)), id)
  assert.equal(p.note_filename, id + '.md', id)
  assert.equal(p.note_path, `papers/${p.year < 2025 ? 'foundations' : p.year}/${p.note_filename}`, id)
  const note = read(p.note_path)
  assert.deepEqual(headings(note), fields, id)
  const sections = note.split(/^## .+$/gm)
  assert(titleKey(sections[1]).includes(titleKey(p.title)), `Title differs from review in ${id}`)
  checkFacets(p, sections)
  for (const url of [p.paper_url, p.reviewed_version_url, p.code_url, p.project_repo_url, p.artifact_url, p.replication_url].filter(Boolean)) {
    assert.equal(new URL(url).protocol, 'https:', id)
  }
  if (p.artifact_commit) {
    assert.match(p.artifact_commit, /^[a-f0-9]{40}$/, id)
    assert(p.artifact_url, id)
  }
  const arxiv = p.paper_url.split('/abs/')[1]
  if (arxiv && p.doi?.startsWith('10.48550/arXiv.')) assert.equal(p.doi, '10.48550/arXiv.' + arxiv, id)
  if (p.arxiv) assert.equal(p.arxiv, arxiv, id)
  if (p.paper_url.startsWith('https://arxiv.org/abs/') && p.revision !== 'Official proceedings version') {
    assert.match(p.revision, /^v[1-9]\d*$/, id)
    assert(p.reviewed_version_url.endsWith('/' + arxiv + p.revision), id)
  }
  // PDF and HTML views can refer to the same inspected revision.
  const canonical = text => text.replaceAll('arxiv.org/pdf/', 'arxiv.org/html/')
  assert(canonical(note).includes(canonical(p.reviewed_version_url)), `Missing inspected revision in ${id}`)
  if (p.code_commit) {
    assert.match(p.code_commit, /^[a-f0-9]{40}$/, id)
    assert(p.code_url && (!p.code_snapshot_url || p.code_snapshot_url.includes(p.code_commit)), id)
    const embedded = p.code_status?.match(/\b[a-f0-9]{40}\b/)
    if (embedded) assert.equal(embedded[0], p.code_commit, id)
  }
}

function output(file, text) {
  if (process.argv.includes('--write')) writeFileSync(file, text)
  else assert.equal(read(file) === text, true, `Stale ${file}. Run npm run generate.`)
}

output('references.bib', bibliography(papers))
output('papers/library.html', library(papers, date))
output('papers/paper-index.md', `# Paper Index

**${count} primary-full-text-reviewed papers** · Latest literature inspection **${date}** · Independent scientific reproductions **${reproduced}**.

The index uses the first public date. Each title opens a review with the study design, numerical conditions and limitations. The source column links to the exact version inspected. Coverage is selective.

[Search and compare](README.md#search-and-compare) · [Offline library](library.html) · [Catalog](../data/papers.json) · [BibTeX](../references.bib) · [Source audit](../docs/source-audit.md)

${statistics(papers)}

${indexTables(papers)}

## Reading the evidence

A primary review checks the source and analyzes its methods and experiments. Code availability is recorded separately. A placeholder or an unavailable repository is never counted as a reproduced algorithm. See the [review guide](README.md) for reading routes and admission rules.
`)

// Leave editorial prose and historical records untouched.
function update(file, blocks) {
  const original = read(file)
  let text = original
  for (const [key, content] of Object.entries(blocks)) {
    const start = `<!-- catalog:${key} -->`
    const end = `<!-- /catalog:${key} -->`
    const parts = text.split(start)
    assert(parts.length === 2 && parts[1].split(end).length === 2, `Missing or repeated ${key} in ${file}`)
    text = parts[0] + start + '\n\n' + content + '\n\n' + end + parts[1].split(end)[1]
  }
  if (text !== original) {
    assert(process.argv.includes('--write'), `Stale ${file}. Run npm run generate.`)
    writeFileSync(file, text)
  }
}

const home = read('README.md')
function tableSize(heading) {
  const section = home.split('## ' + heading + '\n')[1].split('\n## ')[0]
  return section.split('\n').filter(line => line.startsWith('| **')).length
}
const recent = papers.slice(0, 4)
const rows = recent.map(p => `| ${p.date} | [${p.title}](${p.note_path}) | ${p.evidence_boundary} |`)
update('README.md', {
  summary: `| Reviewed papers | Research areas | Algorithm proposals | Independent paper reproductions |
| :---: | :---: | :---: | :---: |
| **[${count}](papers/paper-index.md)** | **[${tableSize('Research map')}](#research-map)** | **[${tableSize('From evidence to experiments')}](#from-evidence-to-experiments)** | **[${reproduced}](docs/source-audit.md)** |

Paper results are **author-reported** unless a review documents independent reproduction. The [research proposals](#from-evidence-to-experiments) remain unvalidated.`,
  recent: `Latest literature review · [${date}](docs/updates/${date}-literature.md) · [Review ledger](data/${latest}). The table is ordered by first public date. Individual reviews retain their own inspection dates.

| First public | Paper and review | Evidence boundary |
| --- | --- | --- |
${rows.join('\n')}

**[Browse all reviews →](papers/paper-index.md)** · [Search and compare](papers/README.md#search-and-compare) · [Machine-readable catalog](data/papers.json) · [BibTeX](references.bib)`
})
console.log(`Checked ${count} reviews, library records, index entries and citations against the catalog.`)
