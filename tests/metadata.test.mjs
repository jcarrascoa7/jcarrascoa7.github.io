// Metadatos de archivos publicados: las imágenes no llevan EXIF/XMP (GPS, cámara, fecha, autor) y los PDF no llevan autor ni rutas locales.
import assert from 'node:assert/strict';
import test from 'node:test';
import { published, read } from './helpers.mjs';

// Nombres de los bloques de metadatos que trae cada imagen publicada.
function imageMetadata(buf, file) {
  const found = [];
  if (/\.webp$/i.test(file)) {
    for (let i = 12; i + 8 <= buf.length; ) {
      const tag = buf.toString('latin1', i, i + 4), size = buf.readUInt32LE(i + 4);
      if (tag === 'EXIF' || tag === 'XMP ') found.push(tag.trim());
      i += 8 + size + (size & 1);
    }
  } else if (/\.jpe?g$/i.test(file)) {
    for (let i = 2; i + 4 <= buf.length && buf[i] === 0xff && buf[i + 1] !== 0xda; i += 2 + buf.readUInt16BE(i + 2)) {
      if (buf[i + 1] === 0xe1) found.push('APP1 (EXIF/XMP)');
      if (buf[i + 1] === 0xed) found.push('APP13 (IPTC)');
    }
  } else if (/\.png$/i.test(file)) {
    for (let i = 8; i + 8 <= buf.length; i += 12 + buf.readUInt32BE(i)) {
      const tag = buf.toString('latin1', i + 4, i + 8);
      if (['eXIf', 'tEXt', 'iTXt', 'zTXt'].includes(tag)) found.push(tag);
    }
  }
  return found;
}

test('las imágenes publicadas no llevan EXIF, XMP ni IPTC', () => {
  const images = published().filter((f) => /\.(webp|jpe?g|png)$/i.test(f));
  assert.ok(images.length > 0);
  const bad = images.map((f) => [f, imageMetadata(read(f), f)]).filter(([, m]) => m.length);
  assert.deepEqual(bad, []);
});

test('los PDF publicados no llevan autor ni rutas de la máquina donde se generaron', () => {
  const pdfs = published().filter((f) => f.endsWith('.pdf'));
  assert.ok(pdfs.length > 0);
  for (const f of pdfs) {
    const raw = read(f).toString('latin1');
    assert.doesNotMatch(raw, /\/Author\s*[(<]/, `${f}: /Author`);
    assert.doesNotMatch(raw, /\/Users\/|\/home\/|[A-Z]:\\\\|file:\/\//, `${f}: ruta local`);
  }
});
