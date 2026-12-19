// CSP por meta (Pages no permite cabeceras): estricta, y coherente con lo que la página carga, para que no rompa el sitio.
import assert from 'node:assert/strict';
import test from 'node:test';
import { published, text } from './helpers.mjs';

const pages = published().filter((f) => f.endsWith('.html'));
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))?.slice(1).find((v) => v !== undefined);
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi')) ?? [];
const isExternal = (url) => /^(https?:)?\/\//i.test(url);

function policy(html) {
  const meta = tags(html, 'meta').find((m) => /^content-security-policy$/i.test(attr(m, 'http-equiv') ?? ''));
  if (!meta) return null;
  return Object.fromEntries(attr(meta, 'content').split(';').map((d) => d.trim().split(/\s+/)).filter(([n]) => n).map(([n, ...v]) => [n.toLowerCase(), v]));
}
// Fuentes efectivas de una directiva (las que no están caen en default-src).
const sources = (csp, name) => csp[name] ?? csp['default-src'] ?? ['*'];

test('cada página declara la CSP antes de cargar cualquier recurso', () => {
  for (const f of pages) {
    const html = text(f);
    const csp = html.search(/<meta[^>]*http-equiv\s*=\s*["']?content-security-policy/i);
    assert.ok(csp > -1, `${f}: falta la CSP`);
    const first = html.search(/<(link|script|style|img)\b/i);
    assert.ok(first === -1 || csp < first, `${f}: la CSP va después de un recurso y no lo cubre`);
  }
});

test('la CSP es estricta: nada en línea, eval, comodines ni orígenes de terceros para scripts', () => {
  for (const f of pages) {
    const csp = policy(text(f));
    assert.deepEqual(csp['default-src'], ["'none'"], `${f}: default-src`);
    for (const d of ['script-src', 'style-src']) {
      const s = sources(csp, d);
      for (const bad of ["'unsafe-inline'", "'unsafe-eval'", '*', 'data:', 'blob:', 'http:', 'https:']) assert.ok(!s.includes(bad), `${f}: ${d} permite ${bad}`);
    }
    assert.ok(sources(csp, 'script-src').every((s) => s === "'self'" || /^'(sha256|sha384|sha512)-/.test(s)), `${f}: script-src fuera de este origen`);
    assert.deepEqual(sources(csp, 'object-src'), ["'none'"], `${f}: object-src`);
    assert.ok(['none', 'self'].some((v) => csp['base-uri']?.join() === `'${v}'`), `${f}: base-uri`);
    assert.ok(['none', 'self'].some((v) => csp['form-action']?.join() === `'${v}'`), `${f}: form-action`);
  }
});

test('la página cumple su propia CSP (no la rompe)', () => {
  for (const f of pages) {
    const html = text(f);
    const csp = policy(html);
    const allows = (directive, url) => {
      const s = sources(csp, directive);
      if (!isExternal(url)) return s.includes("'self'");
      const origin = new URL(url, 'https://x.invalid').origin;
      return s.some((src) => src === origin || src === `${origin}/`);
    };
    assert.deepEqual(tags(html, 'script').filter((t) => !attr(t, 'src')), [], `${f}: <script> en línea`);
    assert.doesNotMatch(html, /<style\b/i, `${f}: <style> en línea`);
    assert.doesNotMatch(html, /<[a-z][^>]*\s(on[a-z]+|style)\s*=/i, `${f}: manejador on*= o style= en línea`);
    assert.doesNotMatch(html, /href\s*=\s*["']?\s*javascript:/i, `${f}: javascript:`);
    for (const t of tags(html, 'script')) assert.ok(allows('script-src', attr(t, 'src')), `${f}: ${t}`);
    for (const t of tags(html, 'img')) assert.ok(allows('img-src', attr(t, 'src')), `${f}: ${t}`);
    for (const t of tags(html, 'link')) {
      const rel = (attr(t, 'rel') ?? '').toLowerCase();
      const directive = rel === 'stylesheet' ? 'style-src' : rel === 'icon' ? 'img-src' : rel === 'preload' ? `${attr(t, 'as')}-src` : null;
      if (directive) assert.ok(allows(directive, attr(t, 'href')), `${f}: ${t}`);
    }
  }
  for (const f of published().filter((p) => p.endsWith('.css'))) {
    for (const [, url] of text(f).matchAll(/url\(\s*["']?([^"')]+)/g)) assert.ok(!isExternal(url) && !url.startsWith('data:'), `${f}: url(${url})`);
    assert.doesNotMatch(text(f), /@import/, `${f}: @import`);
  }
});

test('los scripts y estilos de terceros, si los hay, llevan integridad (SRI)', () => {
  for (const f of pages) {
    const html = text(f);
    const external = [...tags(html, 'script').filter((t) => isExternal(attr(t, 'src') ?? '')), ...tags(html, 'link').filter((t) => /stylesheet/i.test(attr(t, 'rel') ?? '') && isExternal(attr(t, 'href') ?? ''))];
    assert.deepEqual(external.filter((t) => !/^sha(256|384|512)-/.test(attr(t, 'integrity') ?? '')), [], f);
  }
});
