// Protect case-sensitive model names and TeX metacharacters in bibliographic text.
const tex = value => value.replace(/[\\{}$%&#_~^]/g, c => ({
  '\\': '\\textbackslash{}', '~': '\\textasciitilde{}', '^': '\\textasciicircum{}'
})[c] || '\\' + c)

export function citation(p) {
  const arxiv = p.paper_url.match(/^https:\/\/arxiv\.org\/abs\/(.+)$/)?.[1]
  const notes = [`First public date ${p.date}`, `Reviewed version — ${p.revision}`, p.venue.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')]
  if (p.doi_status) notes.push(p.doi_status)
  const fields = {
    title: `{${tex(p.title)}}`,
    author: p.authors.map(tex).join(' and '),
    year: p.year,
    eprint: arxiv,
    archivePrefix: arxiv && 'arXiv',
    primaryClass: p.primary_class,
    doi: p.doi,
    url: p.paper_url,
    note: tex(notes.map(s => s.replace(/\.$/, '')).join('. ') + '.')
  }
  const body = Object.entries(fields).filter(([, value]) => value)
    .map(([key, value]) => `  ${key} = {${value}}`).join(',\n')
  return `@misc{${p.citation_key},\n${body}\n}`
}

export function bibliography(papers) {
  return `% Generated from data/papers.json by npm run generate. Do not edit directly.
% Dates refer to first public records. An arXiv DOI does not establish venue acceptance.

${papers.map(citation).join('\n\n')}
`
}

const cell = text => text.replaceAll('|', '\\|').replaceAll('\n', ' ')

export function indexTables(papers) {
  const groups = Map.groupBy(papers, p => p.year < 2025 ? 'Historical Foundations' : String(p.year))
  const jumps = [...groups.keys()].map(name => `[${name}](#${name.toLowerCase().replaceAll(' ', '-')})`)
  const sections = [...groups].map(([name, entries]) => {
    const rows = entries.map(p => {
      const link = `[${cell(p.title)}](${p.note_path.slice('papers/'.length)})`
      const source = `[${p.revision}](${p.reviewed_version_url})`
      return `| ${p.date} | ${link} | ${cell(p.taxonomy)} | ${source} | ${cell(p.evidence_boundary)} |`
    })
    return `## ${name}

| First public date | Paper and review | Area | Inspected source | Evidence boundary |
| --- | --- | --- | --- | --- |
${rows.join('\n')}`
  })
  return `**Jump to** · ${jumps.join(' · ')} · [Reading routes](README.md) · [Hub home](../README.md)

${sections.join('\n\n')}`
}
