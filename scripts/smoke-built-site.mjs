import { readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url);
const requiredFiles = [
  "index.html",
  "ask/index.html",
  "profile/index.html",
  "experience/index.html",
  "experience/amazon/index.html",
  "experience/intuit-sde2/index.html",
  "projects/index.html",
  "projects/ticketing-analysis-agent/index.html",
  "writing/index.html",
  "writing/url-forwarding/index.html",
  "create-passport-photo/index.html",
  "writing/building-a-private-indian-passport-photo-tool/index.html",
  "writing/diwali-courtyard-architecture/index.html",
  "writing/toon-lab-animation-pipeline/index.html",
  "writing/system-design-reels-methodology/index.html",
  "writing/software-factory-methodology/index.html",
  "llms.txt",
  "resume/index.html",
  "contact/index.html",
  "privacy/index.html",
  "CNAME",
  "sitemap-index.xml",
  "resume/chintan-puggalok-backend-engineer.pdf",
];

const failures = [];
for (const file of requiredFiles) {
  try {
    const info = await stat(new URL(file, dist));
    if (!info.isFile() || info.size === 0) failures.push(`${file} is empty or not a file`);
  } catch {
    failures.push(`${file} is missing`);
  }
}

const profile = await readFile(new URL("profile/index.html", dist), "utf8");
const home = await readFile(new URL("index.html", dist), "utf8");
const ask = await readFile(new URL("ask/index.html", dist), "utf8");
const privacy = await readFile(new URL("privacy/index.html", dist), "utf8");

const expectations = [
  [profile.includes("chintanpuggalokbackenddev@gmail.com"), "approved email is missing from profile"],
  [profile.includes("1.4M+"), "impact metric is missing from profile"],
  [profile.includes("Amazon"), "current employer is missing from profile"],
  [profile.includes("rel=\"canonical\""), "canonical metadata is missing"],
  [home.includes("1.4M+"), "default homepage does not contain the full profile"],
  [home.includes("/ask?mode=visual"), "default homepage Ask AI link is missing"],
  [home.includes('id="builds"') && home.includes('href="https://passport.chintanpuggalok.com/"'), "homepage build discovery/tool links are missing"],
  [!home.includes("PortfolioApp"), "default homepage unexpectedly loads the AI application"],
  [ask.includes("PortfolioApp"), "Ask AI hydration marker is missing"],
  [ask.includes("View full profile"), "Ask AI no-JavaScript profile fallback is missing"],
  [privacy.includes("OpenRouter"), "AI privacy disclosure is missing"],
];
for (const [condition, message] of expectations) if (!condition) failures.push(message);

const writing = await readFile(new URL('writing/index.html', dist), 'utf8');
const tool = await readFile(new URL('create-passport-photo/index.html', dist), 'utf8');
const agentIndex = await readFile(new URL('llms.txt', dist), 'utf8');
const sitemap = await readFile(new URL('sitemap-0.xml', dist), 'utf8');
if (sitemap.includes('/create-passport-photo/')) failures.push('Canonicalized tool landing page must not be in sitemap');
const retiredArticles = ['passport-photo-size-a4-printing', 'local-photo-processing-privacy-testing'];
if ((writing.match(/class="writing-card" href="\/writing\/[^\"]*passport[^\"]*"/g) || []).length !== 1) failures.push('Writing must list only one passport-photo article');
for (const slug of ['diwali-courtyard-architecture', 'toon-lab-animation-pipeline', 'system-design-reels-methodology', 'software-factory-methodology']) {
  if (!writing.includes(`/writing/${slug}/`)) failures.push(`Writing index missing ${slug}`);
}
if (!tool.includes('Make a 35 × 45 mm passport photo sheet for A4 printing.')) failures.push('Dedicated print-sheet search description missing');
if (!tool.includes('rel="canonical" href="https://passport.chintanpuggalok.com/"')) failures.push('Tool landing page should canonicalize to the app subdomain');
if (!tool.includes('demo-showcase.jpg') || !tool.includes('synthetic workflow illustration') || !tool.includes('Single-photo JPEG')) failures.push('Tool landing demo/output guidance missing');
for (const slug of ['building-a-private-indian-passport-photo-tool']) {
  const path = `/writing/${slug}/`;
  for (const [name, content] of [['homepage', home], ['writing index', writing], ['tool page', tool], ['agent index', agentIndex], ['sitemap', sitemap]]) {
    if (!content.includes(path.replace(/\/$/, ''))) failures.push(`${name} does not link/index ${path}`);
  }
  const article = await readFile(new URL(`writing/${slug}/index.html`, dist), 'utf8');
  if (!article.includes('href="https://passport.chintanpuggalok.com/"')) failures.push(`${slug}: tool CTA missing`);
  if (!article.includes('datetime="2026-09-30"')) failures.push(`${slug}: original publication date lost`);
  if (!article.includes('id="photo-sizing-and-printing"') || !article.includes('Draft persistence across browsers')) failures.push(`${slug}: consolidated guidance missing`);
  if (!article.includes('not an official') && !article.includes('cannot guarantee official')) failures.push(`${slug}: acceptance limitation missing`);
  if (article.includes('PortfolioApp')) failures.push(`${slug}: unexpectedly loads the AI app`);
  const schemas = [...article.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const metadata = schemas.flatMap(schema => schema['@graph'] || [schema]).find(schema => schema['@type'] === 'Article');
  if (!metadata || metadata.datePublished !== '2026-09-30' || metadata.dateModified !== '2026-11-05' || !metadata.mainEntityOfPage.includes(path.replace(/\/$/, ''))) failures.push(`${slug}: article structured data missing/incorrect`);
  for (const phrase of ['The A4 template and print checklist', 'passport photo A4 template', '35mm x 45mm', 'print an Indian passport photo online']) {
    if (!article.includes(phrase)) failures.push(`${slug}: missing A4/print guidance: ${phrase}`);
  }
}

async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  }));
  return nested.flat();
}

const textFiles = (await listFiles(dist.pathname)).filter((file) => /\.(?:html|js|css|xml|txt|json)$/i.test(file));
for (const file of textFiles) {
  const text = await readFile(file, "utf8");
  for (const slug of retiredArticles) if (text.includes(`/writing/${slug}`)) failures.push(`retired article still linked/indexed: ${file.replace(dist.pathname, '')}`);
  if (text.includes("8527162716") || text.includes("+918527162716")) {
    failures.push(`phone number leaked into generated text asset: ${file.replace(dist.pathname, "")}`);
  }
}

if (failures.length > 0) {
  console.error("Production smoke test failed:\n- " + failures.join("\n- "));
  process.exit(1);
}

console.log(`Production smoke test passed (${requiredFiles.length} required assets, ${textFiles.length} text assets scanned).`);
