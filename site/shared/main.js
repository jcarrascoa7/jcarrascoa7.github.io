document.documentElement.classList.add('js');
// La línea se llena hasta el 60% de la pantalla y cada estación se enciende al pasar por ahí.
const tracks = [...document.querySelectorAll('.track')];
const stations = [...document.querySelectorAll('.station')];
let queued = false;
function tick() {
  queued = false;
  const y = innerHeight * 0.6;
  for (const t of tracks) {
    const r = t.getBoundingClientRect();
    t.style.setProperty('--p', Math.min(1, Math.max(0, (y - r.top) / r.height)).toFixed(3));
  }
  for (const s of stations) s.classList.toggle('reached', s.getBoundingClientRect().top + 18 < y);
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(tick); } }, { passive: true });
addEventListener('resize', tick);
tick();
// Tocar el correo intenta abrir la app de correo y además copia la dirección, por si no hay app configurada.
const toast = document.createElement('div');
toast.className = 'toast'; toast.setAttribute('role', 'status');
document.body.append(toast);
let hide;
for (const a of document.querySelectorAll('a[href^="mailto:"]')) a.addEventListener('click', async () => {
  const mail = a.href.slice(7).split('?')[0];
  const en = document.documentElement.lang === 'en';
  let ok = false;
  try { await navigator.clipboard.writeText(mail); ok = true; } catch {
    // Respaldo para navegadores que bloquean la API del portapapeles.
    const t = Object.assign(document.createElement('textarea'), { value: mail, readOnly: true });
    t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select();
    try { ok = document.execCommand('copy'); } catch {}
    t.remove();
  }
  toast.textContent = ok ? (en ? 'Email copied: ' : 'Correo copiado: ') + mail : (en ? 'Write to me at ' : 'Escríbeme a ') + mail;
  toast.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => toast.classList.remove('on'), 3000);
});
