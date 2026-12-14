// Maakt losse, door Google leesbare pagina's in /gids/, plus sitemap.xml en robots.txt.
// Gebruik: node scripts/build-gidsen.mjs   (draai opnieuw na het aanpassen van tekst of domein)
import { mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { STEDEN, SOORTEN as SOORTEN_BASIS, BLOGS as BLOGS_BASIS } from './gidsen-inhoud.mjs';
import { BLOGS_NIEUW, KORT, THEMA_BESTAAND, VERWANT_BESTAAND, THEMAS } from './blogs-inhoud.mjs';
import { POPUP, REDIRECTS } from './popup-inhoud.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
// Het adres van de site. Koppel je een eigen domein, zet het hier en draai het script opnieuw.
const SITE = (readFileSync(join(ROOT, 'scripts/site-url.txt'), 'utf8').trim() || 'https://sebastiaanzoet.github.io/locaties.ai').replace(/\/$/, '');
const TODAY = new Date().toISOString().slice(0, 10);
const PILLAR = POPUP.find(g => g.pillar);
for (const g of [...STEDEN, ...SOORTEN_BASIS, ...BLOGS_BASIS]) {
  if (!g.kort && KORT[g.slug]) g.kort = KORT[g.slug];
  if (THEMA_BESTAAND[g.slug]) g.thema = THEMA_BESTAAND[g.slug];
  if (VERWANT_BESTAAND[g.slug]) g.verwant = [...new Set([...(g.verwant || []), ...VERWANT_BESTAAND[g.slug]])];
}
const BLOGS = [...BLOGS_BASIS, ...BLOGS_NIEUW];
const SOORTEN = [...SOORTEN_BASIS, PILLAR];
const ALL = [...STEDEN, ...SOORTEN_BASIS, ...BLOGS, ...POPUP];
const BY = Object.fromEntries(ALL.map(g => [g.slug, g]));
const NL_DATUM = d => new Date(d + 'T12:00:00Z').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
// Tekst met eenvoudige links: [tekst](gids/slug/) of [tekst](https://...). Interne links krijgen het juiste pad ervoor.
const fmt = (s, root) => esc(s).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
  const ext = /^https?:/.test(u);
  return `<a href="${ext ? u : root + u}"${ext ? ' rel="noopener"' : ''}>${t}</a>`;
});
const plain = s => String(s).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const anker = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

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
.links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 28px;margin-top:12px}.links a{display:block;padding:10px 0;border-bottom:1px solid var(--line);text-decoration:none;font-weight:600}.links a:hover{color:#a9553a}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:16px}.cards a{display:block;background:#fff;border-radius:20px;padding:22px;text-decoration:none}.cards a:hover{box-shadow:0 16px 30px -20px rgb(35 74 61/.5)}.cards b{display:block;font:700 19px Manrope,sans-serif}.cards span{color:var(--mute);font-size:15px}
footer{margin-top:clamp(56px,8vw,96px);background:var(--bos);color:var(--krijt);padding:40px 0}footer a{color:var(--krijt)}footer .wrap{display:flex;flex-wrap:wrap;gap:16px 32px;justify-content:space-between;align-items:center}footer .logo{color:var(--krijt)}footer nav a{font:600 15px Inter,sans-serif;padding:4px 8px}
.tl{font:400 18px Lora,Georgia,serif;margin-left:12px}
.meta{font-size:14px;color:var(--mute);margin:16px 0 0}
.kort{background:#fff;border-left:4px solid var(--klei);border-radius:16px;padding:18px 22px;margin:28px 0 0}.kort b{display:block;font:700 14px Manrope,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#a9553a;margin-bottom:4px}.kort p{margin:0}
.toc{margin:24px 0 0;padding:16px 22px;border:1px solid var(--line);border-radius:16px}.toc b{font:700 15px Manrope,sans-serif}.toc ol{margin:6px 0 0;padding-left:20px}.toc a{text-decoration:none}.toc a:hover{text-decoration:underline}
main ul{margin:0 0 12px;padding-left:22px}main li{margin:0 0 6px}
.bronnen{font-size:15px}.bronnen li{margin:0 0 4px}
main p a,main li a{color:#a9553a}
@media (max-width:760px){nav a:not(.ncta){display:none}.links,.cards{grid-template-columns:1fr}}
@media (min-width:761px) and (max-width:1000px){.links{grid-template-columns:repeat(2,minmax(0,1fr))}}`;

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
<div><h3>Pop-up &amp; concept store</h3>${POPUP.filter(g => !g.stad).map(g => `<a href="${root}gids/${g.slug}/"${g.slug === cur ? ' aria-current="page"' : ''}>${esc(g.kortetitel || g.titel)} →</a>`).join('')}</div>
<div><h3>Blogs</h3>${blogKeuze(cur).map(g => `<a href="${root}gids/${g.slug}/"${g.slug === cur ? ' aria-current="page"' : ''}>${esc(g.kortetitel || g.titel)} →</a>`).join('')}<a href="${root}gids/#blogs"><b>Alle blogs →</b></a></div></div>`;
// Zes blogs: eerst uit hetzelfde thema als de huidige pagina, daarna de rest.
function blogKeuze(cur) {
  const t = BY[cur]?.thema;
  return [...BLOGS.filter(b => t && b.thema === t), ...BLOGS.filter(b => !t || b.thema !== t)].filter(b => b.slug !== cur).slice(0, 6);
}

function guide(g) {
  const root = '../../', path = `gids/${g.slug}/`, url = `${SITE}/${path}`;
  const datum = g.bijgewerkt || TODAY;
  const ctaKop = g.ctaKop || (g.soort === 'stad' ? `Locaties in ${g.naam}` : g.soort === 'ruimte' ? `${g.naam} zoeken` : 'Vind jouw plek');
  const inPop = g.soort === 'popup' && !g.pillar;
  const crumbs = [['Gidsen', 'gids/'], ...(inPop ? [[PILLAR.kortetitel || PILLAR.titel, `gids/${PILLAR.slug}/`]] : []), [g.kortetitel || g.titel, path]];
  const crumbLabel = g.soort === 'blog' ? 'Blog' : g.soort === 'popup' ? (g.pillar ? 'Pop-up &amp; concept store' : `<a href="${root}gids/${PILLAR.slug}/">Pop-up winkel huren</a>`) : esc(g.naam);
  // "Lees ook": eigen keuze, plus voor stadsgidsen de pop-up pagina van die stad.
  const verwant = [...(g.verwant || []), ...(g.soort === 'stad' ? POPUP.filter(p => p.stad === g.naam).map(p => p.slug) : [])].map(s => BY[s]).filter(Boolean);
  const lang = g.secties.length >= 4;
  const sec = s => `<section id="${anker(s.kop)}"><h2>${esc(s.kop)}</h2>${(s.tekst || []).map(t => `<p>${fmt(t, root)}</p>`).join('')}${s.punten?.length ? `<ul>${s.punten.map(t => `<li>${fmt(t, root)}</li>`).join('')}</ul>` : ''}${(s.na || []).map(t => `<p>${fmt(t, root)}</p>`).join('')}</section>`;
  const body = `<div class="hero"><div class="wrap narrow"><p class="crumb"><a href="${root}gids/">Gidsen</a> · ${crumbLabel}</p><h1>${esc(g.titel)}</h1><p class="lead">${fmt(g.intro, root)}</p>${g.gepubliceerd ? `<p class="meta">Door de redactie van locaties.ai · Bijgewerkt op <time datetime="${datum}">${NL_DATUM(datum)}</time></p>` : ''}</div></div>
<div class="wrap narrow">
${g.kort ? `<div class="kort"><b>Kort antwoord</b><p>${fmt(g.kort, root)}</p></div>` : ''}
${lang ? `<div class="toc" role="navigation" aria-label="Op deze pagina"><b>Op deze pagina</b><ol>${g.secties.map(s => `<li><a href="#${anker(s.kop)}">${esc(s.kop)}</a></li>`).join('')}${g.faq?.length ? '<li><a href="#veelgestelde-vragen">Veelgestelde vragen</a></li>' : ''}</ol></div>` : ''}
${g.secties.map(sec).join('\n')}
<div class="cta"><div><h2>${esc(ctaKop)}</h2><p>${esc(g.ctaTekst || 'Bekijk de plekken die passen en vraag direct een offerte aan.')}</p></div><a class="btn" href="${root}${g.app}">Bekijk locaties →</a></div>
${g.faq?.length ? `<section id="veelgestelde-vragen"><h2>Veelgestelde <em>vragen</em></h2>${g.faq.map(([v, a]) => `<details><summary>${esc(v)}</summary><p>${fmt(a, root)}</p></details>`).join('')}</section>` : ''}
${verwant.length ? `<section><h2>Lees <em>ook</em></h2><div class="cards">${verwant.map(v => `<a href="${root}gids/${v.slug}/"><b>${esc(v.kortetitel || v.titel)}</b><span>${esc(v.omschrijving)}</span></a>`).join('')}</div></section>` : ''}
${g.bronnen?.length ? `<section class="bronnen"><h2>Bronnen</h2><ul>${g.bronnen.map(([t, u]) => `<li><a href="${u}" rel="noopener">${esc(t)}</a></li>`).join('')}</ul><p>Regels kunnen veranderen en verschillen per gemeente. Check altijd de actuele informatie bij de bron of je gemeente.</p></section>` : ''}
<section><h2>Meer <em>gidsen</em></h2>${linkList(root, g.slug)}</section>
</div>`;
  const article = { '@context': 'https://schema.org', '@type': g.soort === 'blog' || g.soort === 'popup' ? 'BlogPosting' : 'Article', headline: g.titel, description: g.omschrijving, inLanguage: 'nl-NL', mainEntityOfPage: url, url, image: `${SITE}/kas.webp`, dateModified: datum, publisher: { '@type': 'Organization', name: 'locaties.ai', url: `${SITE}/`, logo: { '@type': 'ImageObject', url: `${SITE}/kas.webp` } } };
  if (g.gepubliceerd) Object.assign(article, { datePublished: g.gepubliceerd || datum, author: { '@type': 'Organization', name: 'Redactie locaties.ai', url: `${SITE}/` }, ...(g.over ? { about: g.over.map(n => ({ '@type': 'Thing', name: n })) } : {}), ...(g.bronnen?.length ? { citation: g.bronnen.map(([, u]) => u) } : {}), ...(g.stad ? { spatialCoverage: { '@type': 'City', name: g.stad, containedInPlace: { '@type': 'Country', name: 'Nederland' } } } : {}) });
  const jsonld = [article, { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: `${SITE}/${p}` })) }];
  if (g.faq?.length) jsonld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faq.map(([v, a]) => ({ '@type': 'Question', name: v, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
  return { path, html: page({ root, path, seo: g.seo, omschrijving: g.omschrijving, body, jsonld, on: 'gids' }) };
}

function redirect(van, naar) {
  const url = `${SITE}/${naar}`;
  return { path: van, html: `<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><title>Verhuisd</title><link rel="canonical" href="${url}"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0; url=${url}"></head><body><p>Deze pagina is verhuisd naar <a href="${url}">${url}</a>.</p></body></html>\n`, skipSitemap: true };
}

function overview() {
  const root = '../', path = 'gids/';
  const cards = l => `<div class="cards">${l.map(g => `<a href="${root}gids/${g.slug}/"><b>${esc(g.titel)}</b><span>${esc(g.omschrijving)}</span></a>`).join('')}</div>`;
  const body = `<div class="hero"><div class="wrap"><p class="crumb">Gidsen</p><h1>Ruimte voor <em>jouw plannen</em></h1><p class="lead">Tips en de beste plekken voor je meeting, congres, feest, pop-up store of concept store. Per stad en per soort ruimte.</p></div></div>
<div class="wrap"><section><h2>Per <em>stad</em></h2>${cards(STEDEN)}</section><section><h2>Per soort <em>ruimte</em></h2>${cards(SOORTEN)}</section><section><h2>Pop-up &amp; <em>concept store</em></h2>${cards(POPUP.filter(g => !g.stad))}<h3>Pop-up store per stad</h3>${cards(POPUP.filter(g => g.stad))}</section><section id="blogs"><h2><em>Blogs</em></h2>${THEMAS.map(([k, n]) => `<h3>${esc(n)}</h3>${cards(BLOGS.filter(b => b.thema === k))}`).join('')}</section></div>`;
  return { path, html: page({ root, path, seo: 'Gidsen: locatie huren per stad en soort ruimte | locaties.ai', omschrijving: 'Tips en locaties per stad (Amsterdam, Rotterdam, Utrecht, Den Haag, Eindhoven) en per soort ruimte: vergader-, congres-, event-, feest-, verjaardags- en pop-up locatie.', body, on: 'gids' }) };
}

rmSync(join(ROOT, 'gids'), { recursive: true, force: true });
const pages = [overview(), ...ALL.map(guide), ...Object.entries(REDIRECTS).map(([v, n]) => redirect(v, n))];
for (const p of pages) { const f = join(ROOT, p.path, 'index.html'); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, p.html); }
const urls = ['', ...pages.filter(p => !p.skipSitemap).map(p => p.path)];
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}/${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}\n</urlset>\n`);
// AI-zoekmachines en hun crawlers mogen alles lezen (GEO). De gidsen zijn bedoeld om geciteerd te worden.
const AI_BOTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\n${AI_BOTS.map(b => `User-agent: ${b}`).join('\n')}\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
// llms.txt: een korte, leesbare kaart van de site voor AI-assistenten (llmstxt.org).
const lijst = l => l.map(g => `- [${g.titel}](${SITE}/gids/${g.slug}/): ${g.omschrijving}`).join('\n');
writeFileSync(join(ROOT, 'llms.txt'), `# locaties.ai

> locaties.ai is een Nederlands platform om een locatie te vinden en te huren voor een meeting, heidag, congres, event, borrel, feest, verjaardag, pop-up store of concept store. Je beschrijft in één zin wat je organiseert en ziet passende locaties met capaciteit per opstelling, prijs en reviews, en vraagt direct een offerte aan. Huurders betalen niets; aanbieders melden hun locatie gratis aan. Tagline: "Ruimte voor jouw plannen."

De gidsen hieronder zijn geschreven door de redactie van locaties.ai. Ze bevatten geen verzonnen prijzen of cijfers; regels zijn gebaseerd op bronnen als KVK, Ondernemersplein en de Belastingdienst, die per pagina staan vermeld.

- [Zoek een locatie](${SITE}/): zoeken op soort bijeenkomst, plaats, aantal gasten en budget.
- [Alle gidsen](${SITE}/gids/): overzicht per stad, per soort ruimte en per onderwerp.

## Locatie huren per stad
${lijst(STEDEN)}

## Per soort ruimte
${lijst(SOORTEN_BASIS)}

## Pop-up winkel en concept store
${lijst(POPUP)}

${THEMAS.map(([k, n]) => `## ${n}\n${lijst(BLOGS.filter(b => b.thema === k))}`).join('\n\n')}
`);
console.log(`${pages.length} pagina's gemaakt voor ${SITE}`);
