'use strict'
const $ = id => document.getElementById(id)
const { papers, date, vocabulary } = JSON.parse($('catalog').textContent)
const labels = {
  areas: 'Research area', methods: 'Training or research method', models: 'Model',
  benchmarks: 'Benchmark', year: 'First public year', code: 'Code status', evidence: 'Evidence'
}
const byId = new Map(papers.map(p => [p.id, p]))
const selected = new Set()
const form = $('facets')
const params = new URLSearchParams(location.hash.slice(1))
const fold = s => s.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/[-–\s]/g, '')
const index = new Map(papers.map(p => [p, fold([p.id, p.title, p.authors, p.key, p.bib, p.taxonomy,
  p.boundary, p.source, p.locators, p.date, ...Object.keys(labels).map(k => p[k])].flat().join(' | '))]))
const values = (p, k) => Array.isArray(p[k]) ? (p[k].length ? p[k] : ['Not indexed']) : [p[k]]
let results = []

// Catalog text is always inserted as text, including titles and citation strings.
function el(tag, className, ...children) {
  const element = document.createElement(tag)
  if (className) element.className = className
  element.append(...children)
  return element
}
function action(label, handler, style = 'link') {
  const button = el('button', style, label)
  button.onclick = handler
  return button
}
function link(label, url) {
  const a = el('a', '', label + ' ↗')
  a.href = url
  a.target = '_blank'
  a.rel = 'noopener'
  return a
}
function download(list) {
  const bib = list.map(p => p.bib).join('\n\n') + '\n'
  const a = el('a')
  a.href = URL.createObjectURL(new Blob([bib], { type: 'application/x-bibtex;charset=utf-8' }))
  a.download = list.length === 1 ? list[0].key + '.bib' : 'rsi-papers.bib'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
function show(title, children, wide = false) {
  const dialog = document.querySelector('dialog')
  dialog.classList.toggle('wide', wide)
  $('dialog-title').textContent = title
  $('content').replaceChildren(...children)
  dialog.showModal()
  $('content').scrollTo(0, 0)
}
function table(rows) {
  const body = el('tbody')
  for (const [heading, ...cells] of rows) {
    const th = el('th', '', heading)
    th.scope = 'row'
    body.append(el('tr', '', th, ...cells.map(c => el('td', '', c))))
  }
  return el('table', '', body)
}
function source(p) {
  return link('Source · ' + p.revision, p.source)
}
function section(p, name, title) {
  const { anchor, text } = p.sections[name]
  return el('div', '', text, el('div', 'actions', link(title, p.review + '#' + anchor)))
}
function tags(p, field) {
  if (!p[field].length) return 'Not indexed'
  const group = el('div', 'tags')
  for (const tag of p[field]) group.append(link(tag, p.review + '#' + p.mentions[tag]))
  return group
}
function artifact(p) {
  const box = el('div', '', p.code)
  if (p.artifact) box.append(' · ', link(p.commit?.slice(0, 8) || 'Artifact record', p.artifact))
  if (p.supplement) box.append(' · ', link('Supplement', p.supplement))
  if (p.codeNote) box.append('\n', p.codeNote.replace(/^Not verified[;:] /, ''))
  return box
}
function evidence(p) {
  const box = el('div', '', el('strong', '', p.evidence), '\n',
    p.replication === 'Not run' ? 'No independent run recorded.' : p.replication)
  if (p.replicationUrl) box.append(' ', link('Replication', p.replicationUrl))
  return box
}
function inspect(p, cite = false) {
  const bib = el('pre', '', p.bib)
  const copy = action('Copy BibTeX', async () => {
    try {
      await navigator.clipboard.writeText(p.bib)
      copy.textContent = 'Copied'
    } catch {
      window.getSelection().selectAllChildren(bib)
      copy.textContent = 'Text selected · copy manually'
    }
  })
  const citation = [
    el('div', 'actions', copy, action('Download .bib', () => download([p]))), bib
  ]
  const content = [
    el('h3', '', p.title),
    el('p', 'byline', p.authors.join(', ')),
    el('div', 'actions', source(p), link('Full review', p.review), link('Results and conditions', p.review + '#' + p.resultsAnchor))
  ]
  if (cite) return show('Cite this paper', [...content, ...citation])
  const details = [
    ['method', 'Methodology and algorithm'], ['setup', 'Experimental setup'],
    ['baselines', 'Benchmarks and baselines'], ['limitations', 'Limitations'],
    ['code', 'Implementation evidence'], ['reproducibility', 'Reproducibility']
  ].map(([name, title]) => el('details', '', el('summary', '', title), section(p, name, 'Review section')))
  show('Evidence record', [...content, table([
    ['Evidence', evidence(p)], ['Boundary', p.boundary], ['First public', p.date],
    ['Venue', p.venue], ['Areas', p.areas.join(' · ')], ['Methods', p.methods.join(' · ')],
    ['Models', tags(p, 'models')], ['Benchmarks', tags(p, 'benchmarks')],
    ['Code', artifact(p)], ['Paper reviewed', p.reviewed + ' · ' + p.revision],
    ['Source locators', p.locators.join('\n')]
  ]), ...details, el('details', '', el('summary', '', 'BibTeX citation'), ...citation)])
}

function compare() {
  const list = [...selected].map(id => byId.get(id))
  const common = list[0].benchmarks.filter(b => list.every(p => p.benchmarks.includes(b)))
  const fields = [
    ['Paper', p => p.title], ['First public', p => p.date], ['Area', p => p.areas.join(' · ')],
    ['Methods', p => p.methods.join(' · ')], ['Models', p => tags(p, 'models')],
    ['Benchmarks', p => tags(p, 'benchmarks')], ['Evidence', evidence],
    ['Boundary', p => p.boundary], ['Code', artifact],
    ['Sources', p => el('div', '', source(p), '\n', p.locators.join('\n'), '\nReviewed ' + p.reviewed)],
    ['Procedure', p => section(p, 'method', 'Method review')],
    ['Setup', p => section(p, 'setup', 'Setup review')],
    ['Baselines', p => section(p, 'baselines', 'Baseline review')],
    ['Results', p => link('Results and conditions', p.review + '#' + p.resultsAnchor)],
    ['Limitations', p => section(p, 'limitations', 'Limitations review')],
    ['Code review', p => section(p, 'code', 'Artifact review')],
    ['Reproducibility', p => section(p, 'reproducibility', 'Reproducibility review')]
  ]
  const grid = table(fields.map(([field, value]) => [field, ...list.map(value)]))
  const row = grid.createTHead().insertRow()
  row.append(el('th', '', 'Study'), ...list.map(p => el('th', '', link(p.id, p.review))))
  grid.style.setProperty('--studies', list.length)
  show('Compare papers', [
    el('p', '', el('strong', '', 'Shared benchmark tags · '), common.join(', ') || 'None indexed'),
    el('p', 'note', 'A shared name does not establish matching splits, metrics or budgets. Check the source conditions below before comparing results.'),
    el('p', 'swipe', 'Scroll horizontally to view each study.'),
    action('Export selected BibTeX ↓', () => download(list)), grid
  ], true)
}

function statistics() {
  const rows = []
  for (const k of ['areas', 'methods', 'year', 'code', 'evidence']) {
    const options = vocabulary[k] || [...new Set(papers.map(p => p.year))]
    const counts = options.map(option => {
      const n = results.filter(p => values(p, k).includes(option)).length
      return option + ' · ' + n
    })
    rows.push([labels[k], counts.join('\n')])
  }
  show('Collection statistics', [
    el('p', '', `Current selection · ${results.length} of ${papers.length} papers. Papers can have several areas and methods.`),
    table(rows)
  ])
}

function remember() {
  const state = new URLSearchParams()
  for (const [key, value] of new FormData(form)) if (value) state.set(key, value)
  if ($('query').value) state.set('q', $('query').value)
  if ($('sort').value !== 'new') state.set('sort', $('sort').value)
  for (const id of selected) state.append('paper', id)
  history.replaceState(null, '', state.size ? '#' + state : location.href.split('#')[0])
}

function updateSelection() {
  const n = selected.size
  $('clear').hidden = !n
  $('compare').disabled = n < 2
  $('compare').textContent = n ? `Compare (${n})` : 'Compare'
  $('hint').textContent = n ? [...selected].join(' · ') : 'Select 2–4 papers to compare their methods and evidence.'
  if (n === 1) $('hint').textContent += ' · Select another paper'
  for (const box of $('results').querySelectorAll('input')) {
    box.checked = selected.has(box.value)
    box.disabled = !box.checked && n === 4
  }
  remember()
}
function item(p) {
  const box = el('input')
  box.type = 'checkbox'
  box.value = p.id
  box.setAttribute('aria-label', 'Select ' + p.title)
  box.onchange = () => {
    if (box.checked) selected.add(p.id)
    else selected.delete(p.id)
    updateSelection()
  }
  const authors = p.authors.length > 3 ? p.authors.slice(0, 3).join(', ') + ' et al.' : p.authors.join(', ')
  return el('article', '', box, el('div', '',
    el('div', 'meta', el('time', '', p.date), '·', el('span', 'area', p.areas.join(' · ')), el('span', 'methods', p.methods.join(' · '))),
    el('h3', '', action(p.title, () => inspect(p), 'title')),
    el('p', 'byline', authors),
    el('p', 'boundary', p.boundary),
    el('div', 'actions', action('Evidence', () => inspect(p)), link('Review', p.review),
      source(p), action('Cite', () => inspect(p, true)),
      el('span', 'status', p.evidence + ' · Code ' + p.code.toLowerCase()))
  ))
}
function render() {
  const terms = $('query').value.trim().split(/\s+/).map(fold)
  const { from, through, ...filters } = Object.fromEntries(new FormData(form))
  results = papers.filter(p => (!from || p.date >= from) && (!through || p.date <= through) &&
    terms.every(t => index.get(p).includes(t)) &&
    Object.entries(filters).every(([k, v]) => !v || values(p, k).includes(v)))
  const sort = $('sort').value
  if (sort === 'old') results.sort((a, b) => a.date.localeCompare(b.date))
  if (sort === 'reviewed') results.sort((a, b) => b.reviewed.localeCompare(a.reviewed))
  if (sort === 'title') results.sort((a, b) => a.title.localeCompare(b.title, 'en'))
  $('count').textContent = `${results.length} of ${papers.length} papers`
  $('export').disabled = !results.length
  $('empty').hidden = !!results.length
  $('empty').querySelector('h2').textContent = from && through && from > through ? 'Check the date range' : 'No matching papers'
  $('results').replaceChildren(...results.map(item))
  updateSelection()
}

for (const [key, label] of Object.entries(labels)) {
  const options = vocabulary[key] || [...new Set(papers.flatMap(p => values(p, key)))]
  if (!vocabulary[key] && key !== 'year') options.sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
  const select = el('select')
  select.name = key
  select.add(new Option('All', ''))
  for (const name of options) select.add(new Option(name, name))
  $('selectors').append(el('label', '', label, select))
}
for (const control of [...form.elements, $('sort')]) {
  const v = params.get(control.name || control.id)
  if (v && (!control.options || [...control.options].some(option => option.value === v))) control.value = v
}
$('dates').open = !!(form.elements.from.value || form.elements.through.value)
$('filters').open = window.innerWidth > 710 || [...new FormData(form).values()].some(Boolean)
$('query').value = params.get('q') || ''
for (const id of params.getAll('paper')) if (byId.has(id) && selected.size < 4) selected.add(id)
if (window.innerWidth <= 710) $('query').placeholder = 'Search papers, authors or IDs'
$('scope').textContent = `${papers.length} primary reviews · ${vocabulary.areas.length} research areas · Latest review ${date}`
$('query').oninput = form.onchange = $('sort').onchange = render
form.onreset = () => {
  $('query').value = ''
  // The reset event precedes the browser's restoration of default values.
  setTimeout(render, 0)
}
$('reset').onclick = () => form.reset()
$('clear').onclick = () => { selected.clear(); updateSelection() }
$('stats').onclick = statistics
$('compare').onclick = compare
$('export').onclick = () => download(results)
$('close').onclick = () => document.querySelector('dialog').close()
render()
