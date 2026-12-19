// Enlaces y referrer: las pestañas nuevas no reciben window.opener ni la URL de origen, y no hay enlaces inseguros.
import assert from 'node:assert/strict';
import test from 'node:test';
import { published, text } from './helpers.mjs';

const pages = published().filter((f) => f.endsWith('.html'));
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))?.slice(1).find((v) => v !== undefined);
const anchors = (html) => html.match(/<a\s[^>]*>/gi) ?? [];

test('los enlaces que abren otra pestaña llevan rel="noopener noreferrer"', () => {
  const bad = pages.flatMap((f) =>
    anchors(text(f))
      .filter((a) => attr(a, 'target') === '_blank')
      .filter((a) => { const rel = (attr(a, 'rel') ?? '').split(/\s+/); return !rel.includes('noopener') || !rel.includes('noreferrer'); })
      .map((a) => `${f}: ${a}`),
  );
  assert.deepEqual(bad, []);
});

test('no hay enlaces http:// ni javascript:', () => {
  const bad = pages.flatMap((f) => anchors(text(f)).filter((a) => /^\s*(http:|javascript:)/i.test(attr(a, 'href') ?? '')).map((a) => `${f}: ${a}`));
  assert.deepEqual(bad, []);
});

test('cada página fija una política de referrer estricta', () => {
  for (const f of pages) {
    const meta = text(f).match(/<meta\s[^>]*name\s*=\s*["']?referrer[^>]*>/i)?.[0];
    assert.ok(meta, `${f}: falta <meta name="referrer">`);
    assert.match(attr(meta, 'content'), /^(no-referrer|same-origin|strict-origin|strict-origin-when-cross-origin)$/, f);
  }
});
