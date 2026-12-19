# Seguridad

Sitio estático en GitHub Pages: solo se publica `site/`. Los chequeos de `tests/` corren en cada PR a `main` y antes de cada deploy.

## Riesgos aceptados

### CV antiguo en el historial de git

- **Qué:** `public/cv.pdf`, un CV antiguo con datos de contacto personales que ya no se publican, sigue en el historial público del repo aunque se sacó del árbol en noviembre de 2026.
- **Decisión:** el usuario lo aceptó como riesgo el 2026-12-19 y prefirió no reescribir el historial.
- **Razón:** reescribirlo exige un force-push a `main`. Eso cambia todos los hashes, rompe los clones y forks existentes, y no borra las copias que ya están en caché o en forks.
- **Cómo revertir la decisión:**
  1. En un clon fresco: `git filter-repo --invert-paths --path public/cv.pdf`.
  2. Volver a agregar el remoto y hacer `git push --force origin main`. Si `main` tiene una regla que bloquea el force-push, desactivarla mientras tanto.
  3. Pedir a GitHub Support que purgue las vistas en caché de los commits antiguos (https://support.github.com, «Remove cached views»).
  4. Borrar los clones locales anteriores y volver a clonar.

## Pendiente, manual

- Proteger `main` con un ruleset que exija el check `test` y bloquee el force-push y el borrado.
- Opcional: activar «Dependabot security updates» (Settings → Advanced Security).
