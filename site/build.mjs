// Builds the static pages in the repo root. Run: node site/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { pages } from './pages.mjs';

const root = new URL('../', import.meta.url);
const base = 'https://www.aidhandy.com/';
const APPLY = 'companions.html#apply';
const nav = {
  en: [['travelers.html', 'For travelers'], ['companions.html', 'For companions'], ['safety.html', 'Safety'], ['faq.html', 'FAQ'], ['about.html', 'About'], ['contact.html', 'Contact'], ['es.html', 'Español']],
  es: [['es.html#viajeros', 'Para viajeros'], ['es.html#acompanantes', 'Para acompañantes'], ['es.html#preguntas', 'Preguntas'], ['contact.html', 'Contacto'], ['index.html', 'English']],
};
const t = {
  en: { menu: 'Menu', skip: 'Skip to content', apply: 'Apply as a companion', tag: 'Friendly, verified companions for travelers on the same flight.', co: 'AidHandy', help: 'Help', legal: 'Legal', rights: 'All rights reserved.', cookie: 'We use cookies to measure visits to this site and our ads.', more: 'Cookie policy', yes: 'Accept', no: 'Decline' },
  es: { menu: 'Menú', skip: 'Ir al contenido', apply: 'Postúlate como acompañante', tag: 'Acompañantes amables y verificados para viajeros en el mismo vuelo.', co: 'AidHandy', help: 'Ayuda', legal: 'Legal (en inglés)', rights: 'Todos los derechos reservados.', cookie: 'Usamos cookies para medir las visitas a este sitio y nuestros anuncios.', more: 'Política de cookies (en inglés)', yes: 'Aceptar', no: 'Rechazar' },
};
const link = ([h, l], cur) => `<a href="/${h === 'index.html' ? '' : h}"${h === cur ? ' aria-current="page"' : ''}${l === 'Español' ? ' lang="es" hreflang="es"' : l === 'English' ? ' lang="en" hreflang="en"' : ''}>${l}</a>`;
const list = a => `<ul>${a.map(x => `<li>${link(x)}</li>`).join('')}</ul>`;

function render(p) {
  const l = p.lang || 'en', w = t[l], url = base + (p.file === 'index.html' ? '' : p.file);
  const body = p.legal ? `<div class="in page legal">\n${readFileSync(new URL(`site/legal/${p.file}`, root), 'utf8')}</div>` : p.body;
  const img = `${base}images/${p.og || 'og-home.jpg'}`;
  const alt = p.file === 'index.html' || p.file === 'es.html' ? `
<link rel="alternate" hreflang="en" href="${base}">
<link rel="alternate" hreflang="es" href="${base}es.html">
<link rel="alternate" hreflang="x-default" href="${base}">` : '';
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">${p.file === 'index.html' ? '\n<meta name="p:domain_verify" content="d6df7e58abcd8a95b7ae1ced66d113e7" />' : ''}${p.noindex ? '\n<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#5ba8d4">
<link rel="canonical" href="${url}">${alt}
<meta property="og:type" content="website">
<meta property="og:site_name" content="AidHandy">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&family=Nunito:wght@800&display=swap">
<link rel="stylesheet" href="/assets/site.css">
</head>
<body>
<a class="skip" href="#main">${w.skip}</a>
<header class="top"><div class="in">
<a class="logo" href="/${l === 'es' ? 'es.html' : ''}"><img src="/assets/logo.png" width="${logoW}" height="220" alt="AidHandy"></a>
<button class="menu" aria-expanded="false" aria-controls="nav">${w.menu}</button>
<nav id="nav">${nav[l].map(x => link(x, p.file)).join('')}<a class="btn" href="/${l === 'es' ? 'es.html#postulate' : APPLY}">${w.apply}</a></nav>
</div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="in"><div>
<div><div class="name">Aid<i>H</i>andy</div><p>${w.tag}</p></div>
<div><b>${w.co}</b>${list(nav[l].slice(0, l === 'es' ? 2 : 3).concat(l === 'es' ? [] : [['about.html', 'About']]))}</div>
<div><b>${w.help}</b>${list(l === 'es' ? [['es.html#preguntas', 'Preguntas'], ['contact.html', 'Contacto']] : [['faq.html', 'FAQ'], ['contact.html', 'Contact'], ['data-deletion.html', 'Delete your account']])}</div>
<div><b>${w.legal}</b>${list([['privacy-policy.html', 'Privacy policy'], ['terms.html', 'Terms of service'], ['cookie-policy.html', 'Cookie policy'], ['messaging-terms.html', 'Messaging terms']])}</div>
</div>
<p class="fine">© <span class="yr">2026</span> AidHandy Inc. ${w.rights} <a href="https://www.facebook.com/profile.php?id=61580525173677" rel="noopener">Facebook</a></p>
</div></footer>
${p.track ? `<div class="cookie" id="cookie" hidden><p>${w.cookie} <a href="/cookie-policy.html">${w.more}</a></p><div><button data-c="1">${w.yes}</button><button data-c="0">${w.no}</button></div></div>\n` : ''}<script src="/assets/site.js"></script>
</body>
</html>
`;
}

const png = readFileSync(new URL('assets/logo.png', root));
const logoW = png.readUInt32BE(16);
for (const p of pages) writeFileSync(new URL(p.file, root), render(p));
writeFileSync(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter(p => !p.noindex).map(p => `  <url><loc>${base}${p.file === 'index.html' ? '' : p.file}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`Built ${pages.length} pages`);
