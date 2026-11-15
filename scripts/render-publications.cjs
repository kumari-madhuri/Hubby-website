#!/usr/bin/env node
// app.js is the source of truth for both the browser and the static publication list.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const context = { document: { addEventListener() {} } };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'dist/app.js'), 'utf8')
  + ';this.catalogue = { PUBLICATIONS, sortPublications, renderPublicationGroups };', context);
const { PUBLICATIONS, sortPublications, renderPublicationGroups } = context.catalogue;
const publications = sortPublications(PUBLICATIONS);
const ids = publications.map((p) => p.id);
if (new Set(ids).size !== ids.length) throw new Error('Duplicate publication IDs');
const graph = publications.map((pub) => ({
  '@type': pub.status === 'thesis' ? 'Thesis' : 'ScholarlyArticle',
  '@id': `https://k-kumar.netlify.app/work.html#publication-${pub.id}`,
  headline: pub.title,
  author: pub.authors.split(/, | and /).map((name) => ({ '@type': 'Person', name })),
  datePublished: pub.date || pub.year,
  creativeWorkStatus: pub.status,
  url: pub.links.doi || pub.links.arxiv,
  sameAs: Object.values(pub.links),
  description: pub.venue,
}));
const target = path.join(root, 'dist/work.html');
let html = fs.readFileSync(target, 'utf8');
const list = `<!-- publications:start -->\n${renderPublicationGroups(publications)}\n            <!-- publications:end -->`;
const metadata = '<script id="publication-metadata" type="application/ld+json">\n'
  + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c')
  + '\n    </script>';
if (!/<!-- publications:start -->[\s\S]*?<!-- publications:end -->/.test(html)) throw new Error('Publication markers missing');
html = html.replace(/<!-- publications:start -->[\s\S]*?<!-- publications:end -->/, list);
const metadataPattern = /<script(?: id="publication-metadata")? type="application\/ld\+json">[\s\S]*?<\/script>/;
if (!metadataPattern.test(html)) throw new Error('Publication metadata block missing');
html = html.replace(metadataPattern, metadata);
html = html.replace(/[\t ]+$/gm, '');
if (process.argv.includes('--check')) {
  if (html !== fs.readFileSync(target, 'utf8')) {
    console.error('Static publications are stale. Run node scripts/render-publications.cjs');
    process.exitCode = 1;
  }
} else {
  fs.writeFileSync(target, html);
  console.log(`Rendered ${publications.length} works in ${new Set(publications.map(p => p.year)).size} year groups.`);
}
