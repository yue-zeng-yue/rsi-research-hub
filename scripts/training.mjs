import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'

const read = file => readFileSync(file, 'utf8')
const catalog = JSON.parse(read('data/papers.json'))
const { frameworks, papers, snapshots, records } = JSON.parse(read('data/training.json'))
const methods = [...new Set(records.map(row => row.method))]
const slug = name => name.toLowerCase().replaceAll(' ', '-')
const keys = new Set()
const lines = []
const link = (text, url) => `[${text}](${url})`

for (const [id, snapshot] of Object.entries(snapshots)) {
  const { framework, repo, commit, pr, state, checked } = snapshot
  assert(Object.hasOwn(frameworks, framework), id)
  assert.match(commit, /^[0-9a-f]{40}$/, id)
  assert.equal(new Date(checked).toISOString().slice(0, 10), checked, id)
  if (repo) {
    assert.match(repo, /^[\w.-]+\/[\w.-]+$/, id)
    assert.notEqual(repo.toLowerCase(), frameworks[framework].toLowerCase(), id)
  }
  if (pr !== undefined) {
    assert(!repo && Number.isInteger(pr) && pr > 0 && ['open', 'closed'].includes(state), id)
  }
  assert(records.some(row => row.snapshot === id), `Unused snapshot ${id}`)
}

function citation(id) {
  const paper = papers[id]
  assert(paper?.name && paper.locator, `Missing paper or locator for ${id}`)
  let url = paper.url
  if (paper.catalog) {
    const entry = catalog.find(p => p.id === paper.catalog)
    assert.equal(entry?.revision, paper.revision, `Review the new revision of ${id}`)
    url = entry.reviewed_version_url
  } else {
    assert.match(url, /^https:\/\/arxiv\.org\/(html|pdf)\/\d{4}\.\d+v\d+$/, id)
  }
  return link(paper.name, url) + ' ' + paper.locator
}

function detail({ method, paper, snapshot, status, code, finding }) {
  const { framework, repo, commit, checked, tag, pr, state } = snapshots[snapshot]
  const key = [method, repo || frameworks[framework], commit, paper].join('/')
  assert(!keys.has(key), `Duplicate training record ${key}`)
  keys.add(key)
  const expected = pr ? 'Unmerged PR' : repo ? 'Third-party' : 'Native'
  assert(status === expected || status === 'Not verified', `Inconsistent status for ${key}`)
  assert(finding?.trim() && Object.keys(code).length, `Missing evidence for ${key}`)
  const base = 'https://github.com/' + (repo || frameworks[framework])
  const version = link([tag, commit.slice(0, 8)].filter(Boolean).join(' '), base + '/tree/' + commit)
  const source = pr ? link(`#${pr} (${state})`, base + '/pull/' + pr) : repo?.split('/')[1]
  const paths = Object.entries(code).map(([name, path]) => {
    assert.match(path, /^[\w./-]+#L[1-9]\d*(-L[1-9]\d*)?$/, key)
    assert(!path.includes('..') && !path.startsWith('/'), key)
    return link(name, base + '/blob/' + commit + '/' + path)
  })
  return `| **${framework}** · ${status} | ${citation(paper)} | ${[source, version, ...paths].filter(Boolean).join(' · ')} | ${finding} | ${checked} |`
}

lines.push(`# Training framework support matrix

[Training landscape](../docs/training-landscape.md) · [Evidence records](../data/training.json) · [How to update a record](../CONTRIBUTING.md#training-implementation-evidence)

Use the first table to find a route. Follow a method to inspect the exact settings and limitations. Each date applies only to the linked source snapshot. **Static inspection only.** Runtime compatibility, performance and independent reproduction remain unverified.

| Method | ${Object.keys(frameworks).join(' | ')} |
| --- | ${Object.keys(frameworks).map(() => '---').join(' | ')} |`)
for (const method of methods) {
  const cells = Object.keys(frameworks).map(framework => {
    const entries = records.filter(r => r.method === method && snapshots[r.snapshot].framework === framework)
    return [...new Set(entries.map(r => r.status))].join(' · ') || '—'
  })
  lines.push(`| ${link(method, '#' + slug(method))} | ${cells.join(' | ')} |`)
}

lines.push(`
- **Native** means the inspected upstream tree contains this path. Experimental APIs and bundled examples are identified below.
- **Third-party** identifies a separate integration or fork, including a paper author's implementation outside the framework. Its dependency versions may differ.
- **Unmerged PR** identifies a specific proposal at its head commit. Its state was checked on the date shown.
- **Not verified** identifies an inspected path with insufficient evidence. **—** means the combination has not been assessed. Neither implies absence.

Papers define the method or comparison point. An implementation may diverge from that paper. The GRPO rows concern group-relative outcome advantages. OPD requires teacher feedback on student prefixes. Self-OPD here additionally requires a teacher derived from the student lineage with privileged context. Frozen, live and moving-average teachers are distinct variants. The last rows describe selected multi-stage integrations. A generic trainer alone cannot establish those loops.`)

for (const method of methods) {
  lines.push(`
## ${method}

| Framework and status | Method source | Snapshot and implementation | Scope and limitations | Checked (UTC) |
| --- | --- | --- | --- | --- |`)
  for (const row of records.filter(r => r.method === method)) lines.push(detail(row))
}

const file = 'resources/training-support.md'
const output = lines.join('\n') + '\n'
if (process.argv.includes('--write')) writeFileSync(file, output)
else assert(read(file) === output, 'Stale support matrix. Run npm run generate and review the diff.')
console.log(`Checked ${keys.size} implementation records.`)
