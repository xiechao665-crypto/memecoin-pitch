// Test for the One-Line Memecoin Pitch entry: run main.ts twice the way
// the grader runs it (MAKEFUN_OUTPUT_DIR points at the output directory),
// then check the gate the sealed scorer applies to /output/entry.txt:
// UTF-8 text of 1 to 160 characters, not only white space. The pitch is a
// single line, and two runs must write identical bytes.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

function runOnce() {
  const dir = mkdtempSync(join(tmpdir(), 'memecoin-pitch-'));
  try {
    execFileSync(process.execPath, ['main.ts'], {
      env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
      stdio: 'pipe',
    });
    return readFileSync(join(dir, 'entry.txt'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const first = runOnce();
const second = runOnce();
if (!first.equals(second)) throw new Error('two runs wrote different bytes');

const text = first.toString('utf8');
const body = text.endsWith('\n') ? text.slice(0, -1) : text;
if (text.length < 1 || text.length > 160) {
  throw new Error(`entry.txt is ${text.length} characters; the gate allows 1 to 160`);
}
if (!body.trim()) throw new Error('entry.txt is only white space');
if (body.includes('\n')) throw new Error('the pitch is not a single line');
if (!body.includes('RetireCoin')) throw new Error('the pitch lost its coin name');

console.log(`ok: ${body.length}-character pitch, deterministic, gate-shaped`);
console.log(body);
