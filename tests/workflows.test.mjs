// GitHub Actions: acciones fijadas a un commit, permisos mínimos y credenciales que no quedan en el checkout.
import assert from 'node:assert/strict';
import test from 'node:test';
import { repoFiles, text } from './helpers.mjs';

const workflows = repoFiles('.github/workflows').filter((f) => /\.ya?ml$/.test(f));

// Bloque "permissions:" de primer nivel (columna 0) de un workflow.
const topLevelPermissions = (yml) => yml.match(/^permissions:(.*(?:\n[ \t]+.*)*)/m)?.[1];

test('toda acción externa está fijada a un SHA de commit completo', () => {
  assert.ok(workflows.includes('.github/workflows/pages.yml'));
  const bad = workflows.flatMap((f) =>
    [...text(f).matchAll(/uses:\s*['"]?([^'"\s#]+)/g)]
      .map(([, ref]) => ref)
      .filter((ref) => !ref.startsWith('./') && !/@[0-9a-f]{40}$/.test(ref))
      .map((ref) => `${f}: ${ref}`),
  );
  assert.deepEqual(bad, []);
});

test('los permisos de primer nivel son de solo lectura; la escritura se pide por job', () => {
  for (const f of workflows) {
    const perms = topLevelPermissions(text(f));
    assert.ok(perms !== undefined, `${f}: falta permissions de primer nivel`);
    assert.doesNotMatch(perms, /write/, `${f}: permissions de primer nivel con escritura`);
  }
});

test('ningún workflow usa pull_request_target ni deja credenciales en el checkout', () => {
  for (const f of workflows) {
    const yml = text(f);
    assert.doesNotMatch(yml, /pull_request_target/, f);
    for (const [step] of yml.matchAll(/uses:\s*actions\/checkout@.*(?:\n[ \t]+(?!-).*)*/g)) {
      assert.match(step, /persist-credentials:\s*false/, `${f}: checkout sin persist-credentials: false`);
    }
  }
});

test('el deploy de Pages corre los chequeos antes de publicar', () => {
  const yml = text('.github/workflows/pages.yml');
  assert.match(yml, /uses:\s*\.\/\.github\/workflows\/ci\.yml/);
  assert.match(yml, /needs:\s*\[?\s*checks/);
});
