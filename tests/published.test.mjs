// Qué se publica: solo archivos del sitio, nada de dotfiles, respaldos, sourcemaps, secretos ni teléfono.
import assert from 'node:assert/strict';
import { extname } from 'node:path';
import test from 'node:test';
import { published, repoFiles, text } from './helpers.mjs';

const ALLOWED = new Set(['.html', '.css', '.js', '.svg', '.webp', '.jpg', '.jpeg', '.png', '.gif', '.ico', '.pdf', '.woff2', '.txt', '.xml', '.webmanifest']);
const TEXT = new Set(['.html', '.css', '.js', '.svg', '.txt', '.xml', '.webmanifest', '.md', '.yml', '.yaml', '.json', '.mjs', '.swift', '']);

test('site/ solo publica tipos de archivo del sitio (sin .env, respaldos, sourcemaps ni fuentes de diseño)', () => {
  const files = published();
  assert.ok(files.includes('site/index.html'));
  const bad = files.filter((f) => !ALLOWED.has(extname(f).toLowerCase()));
  assert.deepEqual(bad, []);
});

test('site/ no publica dotfiles ni carpetas ocultas', () => {
  const bad = published().filter((f) => f.split('/').some((part) => part.startsWith('.')));
  assert.deepEqual(bad, []);
});

test('el JS y CSS publicados no apuntan a sourcemaps', () => {
  const bad = published().filter((f) => /\.(js|css)$/.test(f) && /sourceMappingURL=/.test(text(f)));
  assert.deepEqual(bad, []);
});

test('ningún archivo del repo es un secreto ni contiene credenciales', () => {
  const files = repoFiles();
  const secretNames = files.filter((f) => /(^|\/)(\.env(\..*)?|id_rsa|id_ed25519|.*\.(pem|key|p12|pfx|keystore))$/.test(f));
  assert.deepEqual(secretNames, []);
  const patterns = [
    /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36}\b/,
    /\bgithub_pat_[A-Za-z0-9_]{60,}\b/,
    /\bAIza[0-9A-Za-z_-]{35}\b/,
    /\b[rs]k_live_[0-9A-Za-z]{20,}\b/,
    /\bxox[abprs]-[0-9A-Za-z-]{10,}\b/,
  ];
  const leaks = files
    .filter((f) => TEXT.has(extname(f).toLowerCase()))
    .flatMap((f) => patterns.filter((re) => re.test(text(f))).map((re) => `${f}: ${re}`));
  assert.deepEqual(leaks, []);
});

test('el sitio y el CV no publican un teléfono', () => {
  // PRODUCT.md: contacto público = correo, LinkedIn y GitHub; sin teléfono ni dirección.
  const files = [...published(), ...repoFiles('cv')].filter((f) => /\.(html|js|svg|txt)$/.test(f));
  const phone = /tel:|\+\d{2,3}[\s.-]?\(?\d[\d\s.-]{6,}\d/;
  const bad = files.filter((f) => phone.test(text(f)));
  assert.deepEqual(bad, []);
});
