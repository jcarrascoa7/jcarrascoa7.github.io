// Utilidades compartidas por los chequeos de seguridad (node --test, sin dependencias).
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('..', import.meta.url));

const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);

// Archivos versionados o por versionar (respeta .gitignore). Pages publica site/ desde un checkout limpio,
// así que esto es exactamente lo que termina en https://jcarrascoa7.github.io/.
export const repoFiles = (dir = '.') =>
  [...new Set(git('ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', dir))].filter((f) => existsSync(join(root, f)));

export const published = () => repoFiles('site');

export const read = (file) => readFileSync(join(root, file));
export const text = (file) => read(file).toString('utf8');
