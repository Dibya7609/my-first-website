import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const htmlFiles = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name.endsWith('.html')) htmlFiles.push(full);
  }
}

walk(dist);

const failures = [];
const warnings = [];
const allowedTypes = new Set([
  'Organization',
  'ProfessionalService',
  'PostalAddress',
  'Person',
  'ContactPoint',
  'Service',
  'Offer',
  'FAQPage',
  'Question',
  'Answer',
]);

function rel(file) {
  return path.relative(dist, file);
}

function resolveTarget(fromFile, raw) {
  if (!raw || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('data:')) return null;
  let url = raw.trim();
  if (url.startsWith('https://dotimellc.com')) url = url.slice('https://dotimellc.com'.length) || '/';
  else if (url.startsWith('http://') || url.startsWith('https://')) {
    return { external: raw };
  }
  let hash = '';
  const hashAt = url.indexOf('#');
  if (hashAt >= 0) {
    hash = url.slice(hashAt + 1);
    url = url.slice(0, hashAt);
  }
  const queryAt = url.indexOf('?');
  if (queryAt >= 0) url = url.slice(0, queryAt);
  if (url === '') return { file: fromFile, hash };
  if (!url.startsWith('/')) {
    url = path.posix.join(path.posix.dirname('/' + rel(fromFile).split(path.sep).join('/')), url);
  }
  let filePath;
  if (url.endsWith('/')) filePath = path.join(dist, url, 'index.html');
  else filePath = path.join(dist, url);
  return { file: filePath, hash, url };
}

function collect(re, html) {
  const out = [];
  for (const match of html.matchAll(re)) out.push(match[1]);
  return out;
}

const pagesWithOffers = new Set(['index.html', path.join('pricing', 'index.html')]);
const banned = /AggregateRating|ratingValue|lorem ipsum|placeholder text|\$5\/hour|no hidden fees|setup fee/i;

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const here = rel(file);
  if (!html.includes('<title>') || !html.includes('name="description"')) {
    failures.push(`${here} missing title or description`);
  }
  if (!html.includes('rel="canonical"')) failures.push(`${here} missing canonical`);
  if (!/<h1[\s>]/.test(html)) failures.push(`${here} missing h1`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) failures.push(`${here} should have exactly one h1`);

  if (banned.test(html) && !here.includes('refund')) {
    const hit = html.match(banned);
    if (hit && !/not a 24\/7|not 24\/7|Are you 24\/7/i.test(hit[0])) {
      failures.push(`${here} has banned copy near: ${hit[0]}`);
    }
  }
  if (/not a 24\/7 service|not a 24\/7|Not 24\/7|not 24\/7/.test(html) === false && here === 'index.html') {
    failures.push('home does not clearly say the service is not 24/7');
  }

  for (const raw of [...collect(/href="([^"]+)"/g, html), ...collect(/src="([^"]+)"/g, html)]) {
    const target = resolveTarget(file, raw);
    if (!target) continue;
    if (target.external) {
      if (!target.external.includes('schema.org') && !target.external.startsWith('https://dotimellc.com')) {
        warnings.push(`${here} external ${target.external}`);
      }
      continue;
    }
    if (!existsSync(target.file)) failures.push(`${here} broken link ${raw} -> ${target.file}`);
    else if (target.hash) {
      const dest = readFileSync(target.file, 'utf8');
      if (!dest.includes(`id="${target.hash}"`) && !dest.includes(`id='${target.hash}'`)) {
        failures.push(`${here} missing #${target.hash} in ${rel(target.file)}`);
      }
    }
  }

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocks.length !== 1) failures.push(`${here} expected one JSON-LD block, found ${blocks.length}`);
  for (const block of blocks) {
    let data;
    try {
      data = JSON.parse(block[1]);
    } catch (error) {
      failures.push(`${here} JSON-LD parse error ${error.message}`);
      continue;
    }
    const graph = data['@graph'] || [data];
    const types = [];
    const walkNode = (node) => {
      if (!node || typeof node !== 'object') return;
      if (Array.isArray(node)) {
        node.forEach(walkNode);
        return;
      }
      const t = node['@type'];
      const list = Array.isArray(t) ? t : t ? [t] : [];
      list.forEach((name) => {
        types.push(name);
        if (!allowedTypes.has(name)) warnings.push(`${here} unexpected schema type ${name}`);
        if (name === 'Review' || name === 'AggregateRating') failures.push(`${here} has forbidden ${name}`);
      });
      if (node.offers && node.offers.priceCurrency && node.offers.priceCurrency !== 'USD') {
        failures.push(`${here} offer currency ${node.offers.priceCurrency}`);
      }
      Object.values(node).forEach((value) => {
        if (value && typeof value === 'object') walkNode(value);
      });
    };
    walkNode(graph);

    if (!types.includes('Organization') || !types.includes('ProfessionalService')) {
      failures.push(`${here} missing Organization + ProfessionalService`);
    }
    const org = graph.find((node) => {
      const t = node['@type'];
      return Array.isArray(t) && t.includes('Organization');
    });
    if (org) {
      for (const key of ['legalName', 'email', 'telephone', 'url']) {
        if (!org[key]) failures.push(`${here} organization missing ${key}`);
      }
      const names = org.alternateName || [];
      for (const name of ['DoTime', 'Do Time', 'Dotime', 'DoTime LLC']) {
        if (!names.includes(name)) failures.push(`${here} missing alternateName ${name}`);
      }
      if (org.legalName !== 'Dotime LLC') failures.push(`${here} legalName ${org.legalName}`);
      const founders = (org.founders || []).map((person) => person.name);
      if (!founders.includes('Dibya Chowdhury') || !founders.includes('Hurain')) {
        failures.push(`${here} founders ${founders.join(', ')}`);
      }
      const street = org.address && org.address.streetAddress;
      if (street !== '30 N Gould St Ste R') failures.push(`${here} street ${street}`);
    }
    if (pagesWithOffers.has(here)) {
      const services = graph.filter((node) => node['@type'] === 'Service');
      if (services.length !== 3) failures.push(`${here} expected 3 Service nodes, found ${services.length}`);
      const prices = services.map((node) => node.offers && node.offers.price).sort();
      if (prices.join(',') !== '1000,1700,570') failures.push(`${here} prices ${prices.join(',')}`);
    }
    if (here === path.join('faq', 'index.html')) {
      const faq = graph.find((node) => node['@type'] === 'FAQPage');
      if (!faq) failures.push('FAQ page missing FAQPage');
      else {
        const questions = faq.mainEntity.map((q) => q.name);
        const headings = [...html.matchAll(/<h2>(.*?)<\/h2>/g)].map((m) => m[1]);
        if (questions.length < 10 || questions.length > 15) {
          failures.push(`FAQ count ${questions.length}`);
        }
        questions.forEach((q) => {
          if (!headings.includes(q)) failures.push(`FAQ heading missing for: ${q}`);
        });
        faq.mainEntity.forEach((q) => {
          const text = q.acceptedAnswer && q.acceptedAnswer.text;
          if (!text || !html.includes(text.slice(0, 40))) {
            warnings.push(`FAQ answer may not match visible text: ${q.name}`);
          }
        });
      }
    }
  }
}

const refund = readFileSync(path.join(dist, 'refund', 'index.html'), 'utf8');
if (!refund.includes('<!-- CONFIRM WITH DIBYA -->')) failures.push('refund page missing CONFIRM WITH DIBYA comment');

for (const asset of ['contact.php', 'config.json', '.htaccess', 'robots.txt', 'sitemap.xml', 'favicon.svg', 'favicon.ico', 'og.png', 'apple-touch-icon.png', 'logo.png']) {
  if (!existsSync(path.join(dist, asset))) failures.push(`missing dist/${asset}`);
}

const robots = readFileSync(path.join(dist, 'robots.txt'), 'utf8');
if (!robots.includes('https://dotimellc.com/sitemap.xml')) failures.push('robots missing sitemap');

console.log(`Checked ${htmlFiles.length} HTML files`);
if (warnings.length) {
  console.log('\nWarnings:');
  warnings.forEach((item) => console.log(' - ' + item));
}
if (failures.length) {
  console.log('\nFailures:');
  failures.forEach((item) => console.log(' - ' + item));
  process.exit(1);
}
console.log('Site check passed');
