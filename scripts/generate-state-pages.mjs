import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const usaTemplatePath = path.join(distDir, 'usa', 'index.html');
const taxServicePath = path.join(rootDir, 'services', 'usTaxService.ts');

// Extract US_STATES from TypeScript source (single source of truth)
const taxServiceSrc = fs.readFileSync(taxServicePath, 'utf8');
const match = taxServiceSrc.match(/export const US_STATES: USStateTax\[\] = \[([\s\S]*?)\];/);
if (!match) {
  throw new Error('Could not parse US_STATES from services/usTaxService.ts');
}

const states = [];
const lineRegex = /\{\s*code:\s*'([^']+)',\s*name:\s*'([^']+)',\s*rate:\s*([0-9.]+)\s*\}/g;
let m;
while ((m = lineRegex.exec(match[1])) !== null) {
  states.push({
    code: m[1],
    name: m[2],
    rate: parseFloat(m[3]),
    slug: m[2].toLowerCase().trim().replace(/\s+/g, '-'),
  });
}

if (states.length === 0) {
  throw new Error('No states parsed from US_STATES');
}

const template = fs.readFileSync(usaTemplatePath, 'utf8');

for (const st of states) {
  const rateText = st.rate === 0 ? '0% state income tax' : `~${(st.rate * 100).toFixed(2)}% state income tax`;
  const title = `${st.name} Paycheck Calculator 2026 | Tax Rate & Take-Home Pay`;
  const description = `Calculate your 2026 ${st.name} (${st.code}) net pay. Includes Federal Income Tax (IRS brackets), ${rateText}, FICA (Social Security & Medicare), and 401(k).`;
  const canonical = `https://calculadoradesalarioneto.com/usa/${st.slug}/`;

  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${description}">`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonical}" />`
    )
    .replace(
      /<h1[^>]*>US Paycheck Calculator 2026<\/h1>/,
      `<h1 style="font-size: 36px; font-weight: 800; color: #1e293b; margin-bottom: 15px; line-height: 1.2;">${st.name} Paycheck Calculator 2026</h1>`
    )
    .replace(
      /Estimate your weekly, bi-weekly, semi-monthly, monthly, or annual take-home pay in the United States[\s\S]*?<\/p>/,
      `Estimate your weekly, bi-weekly, semi-monthly, monthly, or annual take-home pay in <strong>${st.name} (${st.code})</strong> for 2026 after Federal Income Tax (IRS), ${rateText}, FICA (Social Security &amp; Medicare), and pre-tax 401(k) contributions.</p>`
    )
    .replace(
      /Calcula tu sueldo neto en Estados Unidos[\s\S]*?<\/p>/,
      `Calcula tu sueldo neto en <strong>${st.name} (${st.code})</strong> descontando impuestos federales (IRS), impuesto estatal (${st.rate === 0 ? '0% — sin impuesto estatal' : `~${(st.rate * 100).toFixed(2)}%`}) y FICA (Social Security y Medicare) para 2026.</p>`
    );

  const outDir = path.join(distDir, 'usa', st.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

// Generate updated sitemap.xml with /, /usa/, and all 51 states
const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: 'https://calculadoradesalarioneto.com/', priority: '1.0' },
  { loc: 'https://calculadoradesalarioneto.com/usa/', priority: '0.9' },
  ...states.map((st) => ({
    loc: `https://calculadoradesalarioneto.com/usa/${st.slug}/`,
    priority: '0.8',
  })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Generated ${states.length} US state pages and updated sitemap.xml (${urls.length} URLs).`);
