// CVE-2026-143945: use-after-free en JSON.parse de Node 26.0.0–26.15.0 (arreglado en 26.15.1; 22 y 24 no afectados).
// El sitio no usa Node para construirse ni servirse; solo estos chequeos corren en Node, y nunca en una versión afectada.
import assert from 'node:assert/strict';
import test from 'node:test';
import { repoFiles, text } from './helpers.mjs';

function isSafeNode(spec) {
  const m = String(spec).trim().replace(/^v/, '').match(/^(\d+)(?:\.(\d+))?(?:\.(\d+))?$/);
  if (!m) return false;
  const [major, minor, patch] = [m[1], m[2], m[3]].map((n) => (n === undefined ? undefined : Number(n)));
  if (major === 22 || major === 24) return true;
  if (major > 26) return true;
  // Una versión 26 solo es segura si está fijada completa y es >= 26.15.1 ("26" podría resolver a una afectada).
  return major === 26 && patch !== undefined && (minor > 15 || (minor === 15 && patch >= 1));
}

test('isSafeNode rechaza las versiones afectadas y acepta las arregladas', () => {
  for (const v of ['26', '26.0.0', '26.15', '26.15.0', 'v26.3.2', 'lts/*', 'latest', '25.1.0', '20']) assert.equal(isSafeNode(v), false, v);
  for (const v of ['22', '24', '24.11.1', 'v22.16.0', '26.15.1', '26.16.0', '27']) assert.equal(isSafeNode(v), true, v);
});

test('la versión de Node fijada en .nvmrc y en los workflows no está afectada', () => {
  assert.ok(isSafeNode(text('.nvmrc')), `.nvmrc: ${text('.nvmrc').trim()}`);
  for (const f of repoFiles('.github/workflows')) {
    for (const [, v] of text(f).matchAll(/node-version:\s*['"]?([^'"\s#]+)/g)) assert.ok(isSafeNode(v), `${f}: node-version ${v}`);
  }
});

test('estos chequeos no corren en una versión afectada', () => {
  assert.ok(isSafeNode(process.versions.node), process.version);
});
