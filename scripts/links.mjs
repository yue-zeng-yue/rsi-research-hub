import MarkdownIt from 'markdown-it'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const markdown = new MarkdownIt({ html: true })
const files = new Set(execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean))
const documents = new Map()
const anchors = new Map()
for (const file of files) {
  if (!file.endsWith('.md')) continue
  const html = markdown.render(readFileSync(file, 'utf8'))
  documents.set(file, html)
  const names = new Set()
  for (const [, heading] of html.matchAll(/<h[1-6]>(.*?)<\/h[1-6]>/g)) {
    const base = heading.replace(/<[^>]*>/g, '').trim().toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-')
    let name = base
    for (let i = 1; names.has(name); i++) name = base + '-' + i
    names.add(name)
  }
  anchors.set(file, names)
}

// Parsing the Markdown first excludes formulas, inline code and fenced examples.
const links = /<(?:a|img)\b[^>]*?\b(?:href|src)=["']([^"']+)["']/gi
let count = 0
for (const [file, html] of documents) {
  for (const [, url] of html.matchAll(links)) {
    if (/^[a-z][\w+.-]*:|^\/\//i.test(url)) continue
    const [path, anchor] = url.split('#')
    const target = path ? join(dirname(file), decodeURIComponent(path.split('?')[0])) : file
    assert(files.has(target), `${file} links to missing or untracked file ${url}`)
    if (anchor && anchors.has(target)) {
      assert(anchors.get(target).has(decodeURIComponent(anchor)), `${file} links to missing heading ${url}`)
    }
    count++
  }
}
console.log(`Checked ${count} local links in ${documents.size} Markdown files.`)
