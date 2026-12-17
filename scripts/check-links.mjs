// Checks every internal link and image in dist/ resolves to a built file,
// and that each page has one h1, a title, a meta description and a canonical.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const pages = [];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.html')) pages.push(p);
});
walk(dist);

const resolve = (u) => {
  const path = decodeURI(u.split(/[?#]/)[0]);
  if (path.endsWith('/')) return existsSync(join(dist, path, 'index.html'));
  return existsSync(join(dist, path));
};
let errors = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const rel = page.slice(dist.length - 1);
  const urls = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g), ...html.matchAll(/srcset="([^"]+)"/g)]
    .flatMap((m) => m[1].includes(',') || m[0].startsWith('srcset') ? m[1].split(',').map((s) => s.trim().split(' ')[0]) : [m[1]])
    .filter((u) => u.startsWith('/') && !u.startsWith('//'));
  for (const u of new Set(urls)) if (!resolve(u)) { console.log(`${rel}: broken ${u}`); errors++; }
  if (rel === '/404.html') continue;
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) { console.log(`${rel}: ${h1} h1 tags`); errors++; }
  for (const [name, re] of [['title', /<title>[^<]+<\/title>/], ['description', /<meta name="description" content="[^"]+"/], ['canonical', /<link rel="canonical"/]]) {
    if (!re.test(html)) { console.log(`${rel}: missing ${name}`); errors++; }
  }
  const t = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? '';
  const d = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '';
  if (t.length > 70) console.log(`note ${rel}: title ${t.length} chars`);
  if (d.length > 160) console.log(`note ${rel}: description ${d.length} chars`);
}
console.log(`${pages.length} pages checked, ${errors} errors`);
process.exit(errors ? 1 : 0);
