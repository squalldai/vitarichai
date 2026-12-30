import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const requiredRoutes = [
  '/', '/about', '/solutions', '/solutions/ai-automation', '/solutions/generative-ai',
  '/solutions/ai-agents', '/solutions/data-intelligence', '/solutions/enterprise-integration',
  '/services', '/industries', '/cases', '/insights', '/contact', '/privacy', '/terms',
];
const caseSlugs = [
  'invoice-intake-shared-services',
  'policy-desk-professional-services',
  'service-desk-agent-approval',
  'plant-operations-reporting',
  'saas-support-copilot',
  'referral-intake-clinic-network',
];
const articleSlugs = [
  'how-ai-is-transforming-modern-business-operations',
  'rise-of-ai-agents-in-enterprise-workflows',
  'generative-ai-moving-beyond-experimentation',
  'why-data-readiness-matters-for-enterprise-ai',
  'building-a-practical-ai-adoption-strategy',
  'future-of-intelligent-business-automation',
];
const allRoutes = [
  ...requiredRoutes,
  ...caseSlugs.map((s) => `/cases/${s}`),
  ...articleSlugs.map((s) => `/insights/${s}`),
];

const htmlPath = (route) => {
  if (route === '/') return path.join(DIST, 'index.html');
  const clean = route.replace(/^\/+|\/+$/g, '');
  const direct = path.join(DIST, clean, 'index.html');
  return fs.existsSync(direct) ? direct : path.join(DIST, `${clean}.html`);
};

const problems = [];
for (const route of allRoutes) {
  const file = htmlPath(route);
  if (!fs.existsSync(file)) { problems.push(`MISSING ROUTE: ${route}`); continue; }
  const html = fs.readFileSync(file, 'utf8');
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`MISSING TITLE: ${route}`);
  if (!/name="description" content="[^"]+"/.test(html)) problems.push(`MISSING DESCRIPTION: ${route}`);
  if (!/rel="canonical"/.test(html)) problems.push(`MISSING CANONICAL: ${route}`);
  if (/lorem ipsum|coming soon|placeholder text|todo:/i.test(html)) problems.push(`PLACEHOLDER FOUND: ${route}`);
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const target = m[1];
    if (target.startsWith('/_astro/')) continue;
    const directAsset = path.join(DIST, target.replace(/^\/+/, ''));
    if (fs.existsSync(directAsset) && fs.statSync(directAsset).isFile()) continue;
    if (!fs.existsSync(htmlPath(target))) problems.push(`BROKEN INTERNAL LINK on ${route}: ${target}`);
  }
}

if (!fs.existsSync(path.join(DIST, '404.html'))) problems.push('MISSING 404 PAGE: dist/404.html');

// Cloudflare Pages canonicalizes directory pages with a trailing slash; internal links and
// canonical tags must already use that form to avoid an extra redirect on every navigation.
for (const route of allRoutes) {
  const file = htmlPath(route);
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, 'utf8');
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || '';
  if (route !== '/' && !canonical.endsWith('/')) problems.push(`CANONICAL WITHOUT TRAILING SLASH: ${route} -> ${canonical}`);
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const target = m[1];
    if (target === '/' || target.startsWith('/_astro/')) continue;
    const last = target.split('/').pop() || '';
    if (last.includes('.')) continue;
    if (!target.endsWith('/')) problems.push(`LINK WITHOUT TRAILING SLASH on ${route}: ${target}`);
  }
}

// Article word counts from source markdown
for (const slug of articleSlugs) {
  const file = path.join('src/content/insights', `${slug}.md`);
  if (!fs.existsSync(file)) { problems.push(`MISSING ARTICLE SOURCE: ${slug}`); continue; }
  const body = fs.readFileSync(file, 'utf8').split('---').slice(2).join('---');
  const words = body.trim().split(/\s+/).length;
  if (words < 480 || words > 850) problems.push(`ARTICLE LENGTH OUT OF RANGE (${words}): ${slug}`);
}

console.log(`Checked ${allRoutes.length} routes.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All routes, internal links, metadata and article lengths verified.');
