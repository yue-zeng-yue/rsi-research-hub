import { readFileSync } from 'node:fs'
import { labelSection, vocabulary } from '../facets.mjs'
import { citation } from '../publications.mjs'

const template = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const plain = text => text.trim().replace(/\[([^\]]+)\]\((?:https?:\/\/|\.\.?\/|#)[^)]+\)/g, '$1').replace(/\*\*|`/g, '')

// Keep the inspected paper URL and the review's numbered or unnumbered anchors distinct.
function record(p) {
  const review = readFileSync(p.note_path, 'utf8').split(/^## /m)
  const bodies = review.map(s => s.slice(s.indexOf('\n') + 1))
  const anchor = i => review[i].split('\n')[0].toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-')
  const labels = [...p.facets.models, ...p.facets.benchmarks]
  const mentions = Object.fromEntries(labels.map(label => [label, anchor(labelSection(bodies, label))]))
  const sections = {}
  const positions = { code: 6, method: 8, setup: 10, baselines: 11, limitations: 13, reproducibility: 14 }
  for (const [name, index] of Object.entries(positions)) {
    sections[name] = { anchor: anchor(index), text: plain(bodies[index]) }
  }
  const artifact = p.code_commit ? `${p.code_url}/tree/${p.code_commit}` : p.code_url || p.project_repo_url || p.artifact_url
  return {
    id: p.id, title: p.title, authors: p.authors, date: p.date, year: String(p.year),
    venue: plain(p.venue), taxonomy: p.taxonomy, boundary: p.evidence_boundary,
    ...p.facets, artifact, commit: p.code_commit, codeNote: p.code_status,
    supplement: p.artifact_commit && `${p.artifact_url}/tree/${p.artifact_commit}`,
    sections, mentions, resultsAnchor: anchor(12), locators: p.source_sections,
    source: p.reviewed_version_url, revision: p.revision, reviewed: p.review_date,
    review: `https://github.com/yue-zeng-yue/rsi-research-hub/blob/main/${p.note_path}`,
    replication: p.reproduction_status, replicationUrl: p.replication_url,
    key: p.citation_key, bib: citation(p)
  }
}

export function library(papers, date) {
  const json = value => JSON.stringify(value).replaceAll('<', '\\u003c')
  const data = papers.map(p => json(record(p))).join(',\n')
  const parts = {
    style: template('library.css'), script: template('library.js'),
    catalog: `{"date":${json(date)},"vocabulary":${json(vocabulary)},"papers":[\n${data}\n]}`
  }
  return template('page.html').replace(/\{\{(\w+)\}\}/g, (_, key) => parts[key])
}
