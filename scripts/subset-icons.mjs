// Regenerate the Apache-2.0 Material Symbols subset with uv or Python + fonttools[woff].
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const out = 'src/assets/fonts/material-symbols-outlined.woff2'
const codepoints = 'https://raw.githubusercontent.com/google/material-design-icons/master/variablefont/MaterialSymbolsOutlined%5BFILL%2CGRAD%2Copsz%2Cwght%5D.codepoints'

async function download(url) {
  // Google Fonts only supplies variable WOFF2 to supported browser agents.
  const agent = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'
  const response = await fetch(url, { headers: { 'user-agent': agent } })
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`)
  return response
}

// Dynamic icon props also use literal names in topic, navigation and theme definitions.
const literals = new Set(['route', 'flag', 'trophy', 'emoji_events', 'star', 'school', 'directions_car', 'local_library'])
const namesToKeep = new Set()
const apds = fileURLToPath(new URL('.', import.meta.resolve('@teaspoonlabs/protocol-apds')))
for (const dir of ['src', apds]) {
  for (const file of readdirSync(dir, { recursive: true })) {
    if (!/\.[jt]sx?$/.test(file) || /\.(test|d)\.ts[x]?$/.test(file)) continue
    const source = readFileSync(join(dir, file), 'utf8')
    for (const [, name] of source.matchAll(/<Icon\s+[^>]*?\bname=["']([^"']+)["']/g)) namesToKeep.add(name)
    for (const [, name] of source.matchAll(/['"`]([a-z0-9_]+)['"`]/g)) literals.add(name)
  }
}
const catalog = await (await download(codepoints)).text()
const available = new Set([...catalog.matchAll(/^(\w+) /gm)].map(([, name]) => name))
for (const name of literals) {
  if (available.has(name)) namesToKeep.add(name)
}
const names = [...namesToKeep].sort()

const tmp = mkdtempSync(join(tmpdir(), 'icons-'))
try {
  const check = process.argv.includes('--check')
  const input = check ? out : join(tmp, 'full.woff2')
  if (!check) {
    const url = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..24,300..500,0..1,0&display=swap'
    const css = await (await download(url)).text()
    const fontUrl = css.match(/src: url\((https:[^)]+)\) format\('woff2'\)/)?.[1]
    if (!fontUrl) throw new Error('No WOFF2 URL in the Material Symbols stylesheet')
    writeFileSync(input, Buffer.from(await (await download(fontUrl)).arrayBuffer()))
    mkdirSync('src/assets/fonts', { recursive: true })
  }
  const list = join(tmp, 'names.txt')
  writeFileSync(list, names.join('\n'))
  const args = ['-I', 'scripts/subset-icons.py', input, check ? '--check' : out, list]
  try {
    execFileSync('uv', ['run', '--quiet', '--with', 'fonttools[woff]', 'python', ...args], { stdio: 'inherit' })
  } catch (err) {
    if (err.code !== 'ENOENT') throw err
    execFileSync('python3', args, { stdio: 'inherit' })
  }
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
