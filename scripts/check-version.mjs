// The published CLI must report the same version as the package it ships in.
import { readFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const source = readFileSync(new URL('../latch.mjs', import.meta.url), 'utf8')
const match = source.match(/const VERSION = "([0-9.]+)"/)
if (!match) {
  console.error('no VERSION constant found in latch.mjs')
  process.exit(1)
}
if (match[1] !== pkg.version) {
  console.error('version mismatch: package ' + pkg.version + ' vs cli ' + match[1]);
  process.exit(1)
}
console.log('version ok: ' + pkg.version);
