#!/usr/bin/env node
// app.js is the source of truth for both the browser and the static publication list.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const context = { document: { addEventListener() {} } };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'dist/app.js'), 'utf8')
  + ';this.catalogue = { PUBLICATIONS, TALKS, escapeHTML, sortPublications, renderPublicationGroups };', context);
const { PUBLICATIONS, TALKS, escapeHTML, sortPublications, renderPublicationGroups } = context.catalogue;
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
const videoPattern = /<!-- recorded-videos:start -->[\s\S]*?<!-- recorded-videos:end -->/;
if (!videoPattern.test(html)) throw new Error('Recorded-video markers missing');
const videos = TALKS.filter((talk) => talk.links.video).map((talk) => `
                <a class="recorded-talk-video" href="${escapeHTML(talk.links.video)}" target="_blank" rel="noopener noreferrer">
                  <span class="recorded-talk-meta">${escapeHTML(talk.date)} · ${escapeHTML(talk.venue)}</span>
                  <h4>${escapeHTML(talk.title)}</h4>
                  <strong>Watch recording <span aria-hidden="true">↗</span></strong>
                </a>`).join('\n');
html = html.replace(videoPattern, `<!-- recorded-videos:start -->\n${videos}\n                <!-- recorded-videos:end -->`);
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
