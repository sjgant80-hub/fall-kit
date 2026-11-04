#!/usr/bin/env node
// basis/vendor.mjs — the cost case's figures are not ours. basis/basis.json is copied byte for byte from the repo and
// commit basis/SOURCES.json names, where every figure carries its own source; this checks the copy is still that file.
//
//   node basis/vendor.mjs --pins    re-hash each vendored file against SOURCES.json (no network)
//   node basis/vendor.mjs --check   fetch each source repo at its pinned commit and demand every vendored byte matches
//                                   the committed blob there (what CI runs)
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = JSON.parse(readFileSync(join(ROOT, 'basis', 'SOURCES.json'), 'utf8'));
const sha = (buf) => createHash('sha256').update(buf).digest('hex');

function pins() {
  let bad = 0;
  for (const f of SOURCES.files) {
    const got = sha(readFileSync(join(ROOT, f.path)));
    if (got !== f.sha256) { console.error(f.path + ' DOES NOT MATCH its pin: ' + got); bad++; }
  }
  return bad;
}

function check() {
  let bad = pins();
  const tmp = mkdtempSync(join(tmpdir(), 'basis-'));
  try {
    for (const f of SOURCES.files) {
      const dir = join(tmp, f.repo);
      execFileSync('git', ['init', '-q', dir]);
      execFileSync('git', ['-C', dir, 'fetch', '-q', '--depth', '1', 'https://github.com/sjgant80-hub/' + f.repo + '.git', f.commit]);
      const there = execFileSync('git', ['-C', dir, 'show', 'FETCH_HEAD:' + f.src], { maxBuffer: 1 << 26 });
      const here = readFileSync(join(ROOT, f.path));
      if (!there.equals(here)) { console.error(f.path + ' is NOT byte-identical to ' + f.repo + '@' + f.commit.slice(0, 7) + ':' + f.src); bad++; }
      else console.log(f.path + ' = ' + f.repo + '@' + f.commit.slice(0, 7) + ':' + f.src + ' (' + here.length + ' bytes, sha256 ' + f.sha256.slice(0, 12) + '…)');
    }
  } finally { rmSync(tmp, { recursive: true, force: true }); }
  return bad;
}

const mode = process.argv[2];
if (mode !== '--pins' && mode !== '--check') { console.error('usage: node basis/vendor.mjs --pins | --check'); process.exit(2); }
const bad = mode === '--pins' ? pins() : check();
if (bad) process.exit(1);
if (mode === '--pins') console.log('every vendored basis file matches its pin');
