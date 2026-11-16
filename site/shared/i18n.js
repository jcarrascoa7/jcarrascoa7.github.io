// El HTML trae el español; aquí va el inglés. Cada elemento con data-i18n="clave" se reemplaza al cambiar de idioma.
const EN = {
  title: 'José Tomás Carrasco · Software engineer',
  'nav.trabajos': 'Work', 'nav.proyectos': 'Projects', 'nav.hack': 'Hackathons', 'nav.formacion': 'Education', 'nav.sitios': 'Websites',
  'cta.write': 'Get in touch', 'cta.order': 'Get your website', 'cta.work': 'See my experience', 'cta.cv': 'Download CV',
  'hero.h1': 'Software engineer building products used by thousands of people.',
  'hero.p': 'I lead loyalty and promotions at <b>Neat</b>; before that, <b>Buda</b> and <b>Buk</b>. MSc (AI & XR) and Industrial Engineering, UC Chile. I also build websites for small businesses.',
  'trabajos.h': 'Where I’ve worked',
  'neat.meta': 'Semi Senior Growth Engineer • Jul 2026 – present',
  'neat.what': 'App to pay bills by card: rent, building fees, schools and more.',
  'neat.did': 'I lead rewards and loyalty (NeatClub): raised missions claimed from 32% to 61% and cut failed points deliveries by 82%.',
  'buda.meta': 'Software Engineer • Feb – May 2026',
  'buda.what': 'Chilean crypto exchange and cross-border transfers.',
  'buda.did': 'Built T&C signing for 600,000+ users in 3 countries and self-service refunds: −90% requests.',
  'buk.meta': 'Software Engineer • Jan 2025 – Jan 2026',
  'buk.what': 'HR and finance software for companies.',
  'buk.did': 'Migrated the benefits data model with zero errors for 7,000+ companies and redesigned its form: −80% tickets.',
  'proyectos.h': 'Side projects',
  'cf.meta': 'Personal finance dashboard',
  'cf.p': 'Investments, crypto, pension fund and expenses in one place. Expenses log themselves from bank notifications, emails and statements.',
  'cf.note': 'Screenshot with made-up data.',
  'bx.meta': 'Computer vision • pilot',
  'bx.p': 'Reads a trader’s YouTube livestream with computer vision to mirror their trades via API. Now comparing OCR against a vision model.',
  'gt.meta': 'Master’s thesis • virtual reality',
  'bx.note': 'Public Bitunix futures panel: the view the system reads.',
  'gt.p': 'Git repositories in multiplayer VR: a treemap by commits and author, with AI-generated commit summaries.',
  'hack.h': 'Hackathons', 'hack.h2': 'Building in 36 and 48 hours',
  'ntt.meta': '2022 • 1st place',
  'ntt.p': '48 hours to improve coordination between the field geologist and the shovel operator at a mine, using VR and AR. We won as Los Discípulos de Andrés.',
  'pl.meta': '2025 • 2nd place, Human Enhancement track',
  'pl.p': '200 devs from Latin America, 36 hours. We built 0ratorIA, an app to speak better in public: guided exercises, filler-word analysis and AI cleanup of speeches.',
  'formacion.h': 'Education and earlier work',
  'edu.msc': 'M.Sc. in Engineering', 'edu.msc2': 'Artificial intelligence and immersive experiences • Highest Distinction',
  'edu.ind': 'Industrial Engineering', 'edu.ind2': 'Diploma in Computer Engineering',
  'edu.before': 'Earlier',
  'edu.capstone': 'Capstone coach and teaching assistant, PUC',
  'edu.cipycs': 'CIPYCS: full stack and mixed reality',
  'edu.houreka': 'HOUREKA!: backend and mobile',
  'edu.meik': 'Virtual and augmented reality: MEIK LABS and FONDEF research',
  'route.now': 'today',
  'sitios.h': 'Websites for businesses',
  'sitios.h2': 'For small businesses',
  'sitios.p': 'On the side, I build landing pages and simple online stores on demand.',
  'vd.meta': 'Showcase store • in progress',
  'vd.p1': 'Hand-painted figurines. Catalog by occasion and orders through WhatsApp, made for visitors coming from Instagram.',
  'vd.p2': 'Vero picked this design out of three proposals.',
  'vd.note': 'Prototype: sample photos, prices and sizes.',
  'how.h': 'How I work',
  'how.1h': 'You tell me about your business', 'how.1p': 'What you sell, to whom, and what should happen when someone lands on your site.',
  'how.2h': 'You choose from three proposals', 'how.2p': 'I show you three designs you can click through on your phone and computer. You pick one and we refine it together.',
  'how.3h': 'I publish it', 'how.3p': 'On your own domain with HTTPS, light enough to load fast on mobile data.',
  'contact.h': 'Let’s talk.',
  'contact.p': 'Write to me about a role, a project or a website for your business.',
  'alt.photo': 'José Tomás Carrasco',
  'alt.vd.d': 'Vero deco store on desktop', 'alt.vd.m': 'Vero deco store on mobile',
  'alt.neat.d': 'Neat website on desktop', 'alt.neat.m': 'Neat website on mobile',
  'alt.buda.d': 'Buda.com website on desktop', 'alt.buda.m': 'Buda.com website on mobile',
  'alt.buk.d': 'Buk website on desktop', 'alt.buk.m': 'Buk website on mobile',
  'alt.cf.d': 'CarraFinance dashboard on desktop, with made-up data', 'alt.cf.m': 'CarraFinance dashboard on mobile, with made-up data',
  'alt.bx': 'Bitunix futures panel with the BTCUSDT candlestick chart, order book and buy and sell buttons',
  'alt.gt': 'Three avatars in the GitTruck VR multiplayer room, around a repository treemap and its commit history',
  'alt.ntt1': 'Los Discípulos de Andrés team with the first place sign at Hack The Challenge',
  'alt.ntt2': 'José Tomás on stage at the Hack The Challenge final',
  'alt.ntt3': 'The team hugging after the winners were announced',
  'alt.pl1': 'The 0ratorIA team at Platanus Hack 2025',
  'alt.pl2': 'The team with Platanus Hack signs at Buk',
  'alt.pl3': 'The team working during the hackathon',
  'alt.pl4': 'The team listening to the presentations',
  'alt.pl5': 'Group photo at Platanus Hack 2025',
  'aria.ntt': 'Hack The Challenge photos', 'aria.pl': 'Platanus Hack 2025 photos',
  'aria.prev': 'Previous photo', 'aria.next': 'Next photo',
  'aria.mail': 'Email', 'aria.lang': 'English',
  'href.cv': 'assets/cv/CV_Jose_Tomas_Carrasco_EN.pdf',
};

function swap(attr, sel, en) {
  document.querySelectorAll(`[${sel}]`).forEach((el) => {
    const key = el.getAttribute(sel);
    const store = `es${sel}`;
    if (!(store in el)) el[store] = attr === 'html' ? el.innerHTML : el.getAttribute(attr);
    const val = en ? EN[key] ?? el[store] : el[store];
    attr === 'html' ? (el.innerHTML = val) : el.setAttribute(attr, val);
  });
}

function setLang(lang) {
  const en = lang === 'en';
  document.documentElement.lang = lang;
  swap('html', 'data-i18n', en);
  swap('alt', 'data-i18n-alt', en);
  swap('href', 'data-i18n-href', en);
  swap('aria-label', 'data-i18n-aria', en);
  document.documentElement.dataset.esTitle ??= document.title;
  document.title = en ? EN.title : document.documentElement.dataset.esTitle;
  document.querySelectorAll('[data-lang-toggle]').forEach((b) => b.setAttribute('aria-checked', String(en)));
}

let saved = null;
try { saved = localStorage.getItem('lang'); } catch {}
const browserEs = (navigator.languages || [navigator.language]).some((l) => /^es/i.test(l));
setLang(new URLSearchParams(location.search).get('lang') || saved || (browserEs ? 'es' : 'en'));
document.querySelectorAll('[data-lang-toggle]').forEach((b) => b.addEventListener('click', () => {
  const next = document.documentElement.lang === 'en' ? 'es' : 'en';
  setLang(next);
  try { localStorage.setItem('lang', next); } catch {}
}));

// Carruseles: los botones avanzan casi un ancho de pantalla y se apagan en los extremos.
document.querySelectorAll('[data-carousel]').forEach((c) => {
  const track = c.querySelector('.c-track');
  const [prev, next] = c.querySelectorAll('button');
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const sync = () => {
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * 0.8, behavior: smooth }));
  next.addEventListener('click', () => track.scrollBy({ left: track.clientWidth * 0.8, behavior: smooth }));
  track.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync);
  addEventListener('load', sync);
  sync();
});
