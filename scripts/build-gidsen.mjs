// Maakt losse, door Google leesbare pagina's in /gids/, plus sitemap.xml en robots.txt.
// Gebruik: node scripts/build-gidsen.mjs   (draai opnieuw na het aanpassen van tekst of domein)
import { mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { STEDEN, SOORTEN, BLOGS } from './gidsen-inhoud.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
// Het adres van de site. Koppel je een eigen domein, zet het hier en draai het script opnieuw.
const SITE = (readFileSync(join(ROOT, 'scripts/site-url.txt'), 'utf8').trim() || 'https://sebastiaanzoet.github.io/locaties.ai').replace(/\/$/, '');
const TODAY = new Date().toISOString().slice(0, 10);
const ALL = [...STEDEN, ...SOORTEN, ...BLOGS];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LOGO = '<svg viewBox="0 0 40 52" aria-hidden="true"><path d="M20 51C9 38 1 29 1 19a19 19 0 0 1 38 0c0 10-8 19-19 32z" fill="#234A3D"/><path d="M11.5 31V19a8.5 8.5 0 0 1 17 0v12z" fill="#F7F3E9"/><path d="M15 31V20a5 5 0 0 1 10 0v11z" fill="#D9E1D2"/><circle cx="20" cy="26" r="2.2" fill="#C76C4D"/></svg>';
const LOGO_DARK = LOGO.replace('fill="#234A3D"', 'fill="#F7F3E9"').replace('fill="#F7F3E9"/><path d="M15', 'fill="#234A3D"/><path d="M15');

const CSS = `:root{--bos:#234A3D;--krijt:#F7F3E9;--klei:#C76C4D;--salie:#D9E1D2;--mute:#5a6f66;--line:#e3ddcf}
*{box-sizing:border-box}body{margin:0;background:var(--krijt);color:var(--bos);font:17px/1.7 Inter,system-ui,sans-serif}
a{color:var(--bos)}.wrap{max-width:1120px;margin:0 auto;padding:0 max(4vw,16px)}.narrow{max-width:760px}
header{position:sticky;top:0;z-index:5;background:rgb(247 243 233/.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
header .wrap{display:flex;align-items:center;justify-content:space-between;height:72px;gap:16px}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;font:700 26px Manrope,sans-serif;color:var(--bos)}.logo svg{width:30px;height:39px}.logo span{color:var(--klei);font-size:.75em}
nav{display:flex;gap:6px;align-items:center}nav a{text-decoration:none;font:600 16px Manrope,sans-serif;padding:9px 14px;border-radius:99px}nav a.on{background:var(--salie)}nav a.ncta{border:1.5px solid var(--bos)}
.hero{background:var(--salie);padding:clamp(48px,7vw,96px) 0 clamp(36px,5vw,64px)}
.crumb{font:600 14px Inter,sans-serif;color:#a9553a;margin:0 0 10px}.crumb a{color:inherit}
h1{font:800 clamp(36px,5.5vw,64px)/1.05 Manrope,sans-serif;letter-spacing:-.02em;margin:0 0 18px}h1 em,h2 em{font:400 1em Lora,Georgia,serif;font-style:normal}
.lead{font-size:clamp(18px,1.6vw,21px);max-width:62ch;margin:0}
main section{padding:clamp(28px,4vw,48px) 0 0}h2{font:800 clamp(26px,3vw,34px)/1.15 Manrope,sans-serif;margin:0 0 12px}h3{font:700 19px Manrope,sans-serif;margin:24px 0 6px}
main p{margin:0 0 12px}
.cta{margin:clamp(32px,5vw,56px) 0 0;background:var(--bos);color:var(--krijt);border-radius:24px;padding:clamp(24px,4vw,40px);display:flex;flex-wrap:wrap;gap:16px 32px;align-items:center;justify-content:space-between}
.cta h2{color:var(--krijt);margin:0}.cta p{margin:6px 0 0;opacity:.85}
.btn{display:inline-block;background:var(--klei);color:#fff;text-decoration:none;font:700 18px Manrope,sans-serif;padding:16px 26px;border-radius:99px;white-space:nowrap}.btn:hover{background:#b85d3f}
details{border-bottom:1px solid var(--line);padding:14px 0}summary{font:700 18px Manrope,sans-serif;cursor:pointer}details p{margin:10px 0 0}
.links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 28px;margin-top:12px}.links a{display:block;padding:10px 0;border-bottom:1px solid var(--line);text-decoration:none;font-weight:600}.links a:hover{color:#a9553a}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:16px}.cards a{display:block;background:#fff;border-radius:20px;padding:22px;text-decoration:none}.cards a:hover{box-shadow:0 16px 30px -20px rgb(35 74 61/.5)}.cards b{display:block;font:700 19px Manrope,sans-serif}.cards span{color:var(--mute);font-size:15px}
footer{margin-top:clamp(56px,8vw,96px);background:var(--bos);color:var(--krijt);padding:40px 0}footer a{color:var(--krijt)}footer .wrap{display:flex;flex-wrap:wrap;gap:16px 32px;justify-content:space-between;align-items:center}footer .logo{color:var(--krijt)}footer nav a{font:600 15px Inter,sans-serif;padding:4px 8px}
.tl{font:400 18px Lora,Georgia,serif;margin-left:12px}
@media (max-width:760px){nav a:not(.ncta){display:none}.links,.cards{grid-template-columns:1fr}}`;

function page({ root, path, seo, omschrijving, body, jsonld = [], on = '' }) {
  const url = `${SITE}/${path}`;
  return `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(seo)}</title>
<meta name="description" content="${esc(omschrijving)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article"><meta property="og:title" content="${esc(seo)}"><meta property="og:description" content="${esc(omschrijving)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/kas.webp"><meta property="og:locale" content="nl_NL">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Inter:wght@400;600&family=Lora&display=swap" rel="stylesheet">
<style>${CSS}</style>
${jsonld.map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>
<body>
<header><div class="wrap"><a class="logo" href="${root}">${LOGO}<b>locaties<span>.ai</span></b></a>
<nav aria-label="Hoofdmenu"><a href="${root}#zoeken">Zoeken</a><a href="${root}gids/"${on === 'gids' ? ' class="on"' : ''}>Gidsen</a><a class="ncta" href="${root}#aanbieden">Voeg je locatie toe</a></nav></div></header>
<main>${body}</main>
<footer><div class="wrap"><div><a class="logo" href="${root}">${LOGO_DARK}<b>locaties<span>.ai</span></b></a><span class="tl">Ruimte voor jouw plannen.</span></div>
<nav aria-label="Voettekst"><a href="${root}#zoeken">Zoek een plek</a><a href="${root}#alle">Alle locaties</a><a href="${root}gids/">Gidsen</a><a href="${root}#aanbieden">Voeg je locatie toe</a></nav></div></footer>
</body>
</html>
`;
}

const linkList = (root, cur) => `<div class="links">
<div><h3>Per stad</h3>${STEDEN.map(g => `<a href="${root}gids/${g.slug}/"${g.slug === cur ? ' aria-current="page"' : ''}>${esc(g.titel)} →</a>`).join('')}</div>
<div><h3>Per soort ruimte</h3>${SOORTEN.map(g => `<a href="${root}gids/${g.slug}/"${g.slug === cur ? ' aria-current="page"' : ''}>${esc(g.titel)} →</a>`).join('')}</div>
<div><h3>Blogs</h3>${BLOGS.map(g => `<a href="${root}gids/${g.slug}/"${g.slug === cur ? ' aria-current="page"' : ''}>${esc(g.titel)} →</a>`).join('')}</div></div>`;

function guide(g) {
  const root = '../../', path = `gids/${g.slug}/`;
  const ctaKop = g.soort === 'stad' ? `Locaties in ${g.naam}` : g.soort === 'ruimte' ? `${g.naam} zoeken` : 'Vind jouw plek';
  const body = `<div class="hero"><div class="wrap narrow"><p class="crumb"><a href="${root}gids/">Gidsen</a> · ${g.soort === 'blog' ? 'Blog' : esc(g.naam)}</p><h1>${esc(g.titel)}</h1><p class="lead">${esc(g.intro)}</p></div></div>
<div class="wrap narrow">
${g.secties.map(s => `<section><h2>${esc(s.kop)}</h2>${s.tekst.map(t => `<p>${esc(t)}</p>`).join('')}</section>`).join('\n')}
<div class="cta"><div><h2>${esc(ctaKop)}</h2><p>Bekijk de plekken die passen en vraag direct een offerte aan.</p></div><a class="btn" href="${root}${g.app}">Bekijk locaties →</a></div>
${g.faq?.length ? `<section><h2>Veelgestelde <em>vragen</em></h2>${g.faq.map(([v, a]) => `<details><summary>${esc(v)}</summary><p>${esc(a)}</p></details>`).join('')}</section>` : ''}
<section><h2>Meer <em>gidsen</em></h2>${linkList(root, g.slug)}</section>
</div>`;
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: g.titel, description: g.omschrijving, inLanguage: 'nl-NL', mainEntityOfPage: `${SITE}/${path}`, image: `${SITE}/kas.webp`, dateModified: TODAY, publisher: { '@type': 'Organization', name: 'locaties.ai', url: `${SITE}/` } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Gidsen', item: `${SITE}/gids/` }, { '@type': 'ListItem', position: 2, name: g.titel, item: `${SITE}/${path}` }] },
  ];
  if (g.faq?.length) jsonld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map(([v, a]) => ({ '@type': 'Question', name: v, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return { path, html: page({ root, path, seo: g.seo, omschrijving: g.omschrijving, body, jsonld, on: 'gids' }) };
}

function overview() {
  const root = '../', path = 'gids/';
  const cards = l => `<div class="cards">${l.map(g => `<a href="${root}gids/${g.slug}/"><b>${esc(g.titel)}</b><span>${esc(g.omschrijving)}</span></a>`).join('')}</div>`;
  const body = `<div class="hero"><div class="wrap"><p class="crumb">Gidsen</p><h1>Ruimte voor <em>jouw plannen</em></h1><p class="lead">Tips en de beste plekken voor je meeting, congres, feest of pop-up. Per stad en per soort ruimte.</p></div></div>
<div class="wrap"><section><h2>Per <em>stad</em></h2>${cards(STEDEN)}</section><section><h2>Per soort <em>ruimte</em></h2>${cards(SOORTEN)}</section><section><h2><em>Blogs</em></h2>${cards(BLOGS)}</section></div>`;
  return { path, html: page({ root, path, seo: 'Gidsen: locatie huren per stad en soort ruimte | locaties.ai', omschrijving: 'Tips en locaties per stad (Amsterdam, Rotterdam, Utrecht, Den Haag, Eindhoven) en per soort ruimte: vergader-, congres-, event-, feest-, verjaardags- en pop-up locatie.', body, on: 'gids' }) };
}

rmSync(join(ROOT, 'gids'), { recursive: true, force: true });
const pages = [overview(), ...ALL.map(guide)];
for (const p of pages) { const f = join(ROOT, p.path, 'index.html'); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, p.html); }
const urls = ['', ...pages.map(p => p.path)];
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}/${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`${pages.length} pagina's gemaakt voor ${SITE}`);
