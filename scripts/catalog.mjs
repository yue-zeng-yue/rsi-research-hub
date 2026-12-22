import assert from 'node:assert/strict'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const read = file => readFileSync(file, 'utf8')
const papers = JSON.parse(read('data/papers.json'))
const index = read('papers/paper-index.md').split('\n').filter(line => /^\| \d{4}-/.test(line))
const bib = read('references.bib').split(/^@/m).slice(1)
const headings = text => [...text.matchAll(/^## (?:\d+\. )?(.+)$/gm)].map(m => m[1])
const fields = headings(read('templates/paper-review.md'))
const normalize = text => text.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
const latest = readdirSync('data').filter(f => /^incremental-review-\d{4}-\d\d-\d\d\.json$/.test(f)).sort().at(-1)
const ledger = JSON.parse(read('data/' + latest))
const date = ledger.review_date
const count = papers.length
const reproduced = papers.filter(p => p.independent_replication).length

function unique(values, label) {
  assert.equal(new Set(values).size, values.length, 'Duplicate ' + label)
}

for (const key of ['id', 'paper_url', 'note_path']) unique(papers.map(p => p[key]), key)
unique(bib.map(entry => entry.match(/^[^{]+\{([^,]+),/)[1]), 'citation key')
assert.equal(fields.length, 15)
assert.equal(index.length, count, 'Index count')
assert.equal(bib.length, count, 'Bibliography count')
assert.equal(latest, `incremental-review-${date}.json`)
assert.equal(ledger.reviewed_count, count, 'Latest ledger count')
assert(date >= papers.map(p => p.review_date).sort().at(-1), 'Missing review ledger')

for (const p of papers) {
  const id = p.id
  assert.match(id, /^[a-z0-9-]+$/)
  assert.equal(p.status, 'primary-full-text-reviewed', id)
  assert.equal(typeof p.independent_replication, 'boolean', id)
  assert(p.reproduction_status && p.source_sections.length && p.evidence_boundary && p.taxonomy, id)
  for (const day of [p.date, p.review_date]) assert.equal(new Date(day).toISOString().slice(0, 10), day, id)
  assert(p.date <= p.review_date && p.year === Number(p.date.slice(0, 4)), id)
  assert.equal(p.note_filename, id + '.md', id)
  assert.equal(p.note_path, `papers/${p.year < 2025 ? 'foundations' : p.year}/${p.note_filename}`, id)
  const note = read(p.note_path)
  assert.deepEqual(headings(note), fields, id)
  const arxiv = p.paper_url.split('/abs/')[1]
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

  const row = index.find(line => line.includes(`](${p.note_path.slice(7)})`))
  assert(row?.startsWith('| ' + p.date + ' | ') && row.includes(`](${p.paper_url})`), `Index mismatch for ${id}`)
  assert.equal(normalize(row.match(/\[(.+?)\]/)[1]), normalize(p.title), id)
  const entry = bib.find(text => text.includes('url = {' + p.paper_url + '}'))
  assert(entry, `Missing citation for ${id}`)
  const value = field => entry.match(new RegExp('^  ' + field + ' = [{](.+)[}]', 'm'))?.[1]
  assert.equal(normalize(value('title')), normalize(p.title), id)
  const authors = value('author').split(' and ').map(name => name.split(', ').reverse().join(' '))
  assert.deepEqual(authors.map(normalize), p.authors.map(normalize), id)
  assert.equal(value('year'), String(p.year), id)
  if (arxiv) assert.equal(value('eprint'), arxiv, id)
  assert.equal(value('doi'), p.doi ?? undefined, id)
}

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
const recent = papers.toSorted((a, b) => b.date.localeCompare(a.date)).slice(0, 4)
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

**[Browse all reviews →](papers/paper-index.md)** · [Machine-readable catalog](data/papers.json) · [BibTeX](references.bib)`
})
update('papers/paper-index.md', {
  index: `**${count} primary-full-text-reviewed papers** · Latest literature inspection **${date}** · Independent scientific reproductions **${reproduced}**.`
})
console.log(`Checked ${count} reviews, index entries and citations against the catalog.`)
