import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(path.join(root, file));
const checks = [];
function check(name, run) { run(); checks.push(name); console.log(`PASS ${name}`); }
const production = 'https://bilal-field-support.web.app/';

check('Existing Firebase project and hosting configuration', () => {
  assert.equal(JSON.parse(read('.firebaserc')).projects.default, 'bilal-field-support');
  assert.equal(JSON.parse(read('firebase.json')).hosting.public, 'dist');
});
check('Original protected files and owner photograph preserved byte-for-byte', () => {
  const baseline = JSON.parse(read('docs/preserved-files.json'));
  for (const [file, sha] of Object.entries(baseline)) assert.equal(createHash('sha256').update(read(file)).digest('hex'), sha, file);
});
check('Production robots, sitemap, verification and favicon match source', () => {
  for (const file of ['robots.txt','sitemap.xml','google4605d5ea99c5bee8.html','favicon.svg']) assert.ok(read(`public/${file}`).equals(read(`dist/${file}`)), file);
  assert.match(read('dist/robots.txt').toString(), /Allow:\s*\//);
  assert.ok(read('dist/robots.txt').toString().includes(`${production}sitemap.xml`));
  assert.match(read('dist/sitemap.xml').toString(), /xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9"/);
  assert.ok(read('dist/sitemap.xml').toString().includes(`<loc>${production}</loc>`));
});
check('Indexing, canonical URL, social image and factual structured data', () => {
  const html = read('dist/index.html').toString();
  assert.doesNotMatch(html, /noindex/i);
  assert.match(html, /name="robots" content="index, follow, max-image-preview:large/);
  assert.match(html, /name="google-site-verification" content="[^"]+"/);
  assert.ok(html.includes(`rel="canonical" href="${production}"`));
  assert.ok(html.includes(`property="og:url" content="${production}"`));
  assert.ok(html.includes(`${production}images/social-preview.jpg`));
  const json = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const graph = json['@graph'];
  const org = graph.find(item => item['@type'] === 'Organization');
  assert.equal(org.url, production); assert.equal(org.telephone, '+966598514436');
  const faq = graph.find(item => item['@type'] === 'FAQPage');
  assert.ok(faq && faq.mainEntity.length > 0);
  for (const q of faq.mainEntity) {
    // Schema must only state facts visible on the page (noscript mirrors the FAQ section).
    assert.ok(html.includes(q.name), `FAQ question not visible: ${q.name}`);
    assert.ok(html.includes(q.acceptedAnswer.text), `FAQ answer not visible: ${q.name}`);
  }
  assert.ok(!JSON.stringify(json).includes('aggregateRating'), 'no invented ratings');
  for (const attr of html.matchAll(/(?:src|href)="(\/[^"#]+)"/g)) assert.ok(fs.existsSync(path.join(root, 'dist', attr[1])), attr[1]);
});
check('All local images and fonts included, non-empty and identical in dist', () => {
  for (const folder of ['images','fonts']) for (const file of fs.readdirSync(path.join(root,'public',folder))) {
    const source = read(`public/${folder}/${file}`);
    assert.ok(source.length > 100, `${folder}/${file} is empty or truncated`);
    assert.ok(source.equals(read(`dist/${folder}/${file}`)), file);
    if (file.endsWith('.webp')) { assert.equal(source.toString('ascii',0,4),'RIFF'); assert.equal(source.toString('ascii',8,12),'WEBP'); assert.ok(source.length<180000, `${file} exceeds image budget`); }
    if (file.endsWith('.woff2')) assert.equal(source.toString('ascii',0,4),'wOF2');
  }
  for (const scene of ['site-team','warehouse','site-cleaning','industrial-support']) for (const width of [640,960]) assert.ok(fs.existsSync(path.join(root,`dist/images/${scene}-${width}.webp`)));
});
check('Production JavaScript/CSS build and asset references', () => {
  const files = fs.readdirSync(path.join(root, 'dist/assets'));
  assert.ok(files.some(file=>file.endsWith('.js')));
  assert.ok(files.some(file=>file.endsWith('.css')));
  for (const file of files) {
    const data=read(`dist/assets/${file}`); assert.ok(data.length>0);
    // Budget applies to the entry bundle visitors load first; Firebase/owner
    // chunks are lazy-loaded only on the #owner route.
    const entry = read('dist/index.html').toString().match(/assets\/(index-[^"]+\.js)/)?.[1];
    if(file === entry) assert.ok(data.length<500000,'Entry JavaScript exceeds 500 KB budget');
    if(file.endsWith('.css')) for(const url of data.toString().matchAll(/url\(["']?(\/[^)"']+)/g)) assert.ok(fs.existsSync(path.join(root,'dist',url[1])),url[1]);
  }
});
check('Footer portfolio credit and owner dashboard route in bundle', () => {
  const js = fs.readdirSync(path.join(root, 'dist/assets')).filter(f => f.endsWith('.js'))
    .map(f => read(`dist/assets/${f}`).toString()).join('\n');
  assert.ok(js.includes('https://sohail995320.github.io/My-portfolio/'), 'portfolio credit link');
  assert.ok(js.includes('Website by Sohail Khan'), 'portfolio credit text');
  assert.ok(js.includes('#owner'), 'owner login link');
  assert.ok(js.includes('Owner Dashboard'), 'owner dashboard');
});
console.log(`\n${checks.length}/${checks.length} release checks passed. No deployment performed.`);
