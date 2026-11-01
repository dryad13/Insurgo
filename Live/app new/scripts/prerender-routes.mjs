/**
 * After `vite build`, write a real HTML file per division route so a
 * non-JS crawler on Render gets the right title, description, and text.
 * Render static hosting does not execute the Netlify functions. This script
 * does not try to fake /api/chat or the WhatsApp proxies.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICES, SERVICE_LIST, SITE } from '../src/content.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

function escape(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function withMeta(html, { title, description, url, noscript }) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${escape(title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${escape(url)}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${escape(title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${escape(url)}$2`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript>${noscript}</noscript>`);
}

function serviceHtml(service) {
  const steps = service.process
    .map((step) => `<li><strong>${escape(step.title)}</strong> ${escape(step.description)}</li>`)
    .join('');
  const receives = service.receives.map((item) => `<li>${escape(item)}</li>`).join('');
  return `
      <main style="max-width: 720px; margin: 48px auto; padding: 0 20px; font-family: Inter, sans-serif">
        <p>${escape(service.name)}</p>
        <h1>${escape(service.title)}</h1>
        <p>${escape(service.problem)}</p>
        <h2>Who it is for</h2>
        <p>${escape(service.who)}</p>
        <h2>What you receive</h2>
        <ul>${receives}</ul>
        <h2>Process</h2>
        <ol>${steps}</ol>
        <p>${escape(service.timeline)}</p>
        <p><a href="${SITE.url}/">Insurgo Systems</a></p>
      </main>`;
}

for (const slug of SERVICE_LIST) {
  const service = SERVICES[slug];
  const url = `${SITE.url}/services/${slug}`;
  const html = withMeta(template, {
    title: service.metaTitle,
    description: service.description,
    url,
    noscript: serviceHtml(service),
  });
  const dir = path.join(dist, 'services', slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
  console.log(`prerendered /services/${slug}`);
}
