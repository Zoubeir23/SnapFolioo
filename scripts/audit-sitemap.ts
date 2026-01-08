import fs from 'fs/promises';
import path from 'path';

// When running as an ES module __dirname is not defined; use process.cwd()
const ROOT = process.cwd();
const SRC = path.join(ROOT, 'src');
const SITEMAP = path.join(ROOT, 'public', 'sitemap.xml');
const OUT_JSON = path.join(ROOT, 'test-results', 'sitemap-audit.json');
const OUT_MD = path.join(ROOT, 'test-results', 'sitemap-audit.md');

async function walk(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const res = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walk(res));
    } else if (/\.(tsx?|jsx?|mdx?)$/.test(entry.name)) {
      files.push(res);
    }
  }
  return files;
}

function extractLocsFromSitemap(xml: string): string[] {
  const urls: string[] = [];
  const re = /<loc>(.*?)<\/loc>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml))) {
    try {
      const u = new URL(m[1]);
      urls.push(u.pathname + (u.search || ''));
    } catch (e) {
      // fallback: keep as-is
      urls.push(m[1]);
    }
  }
  return Array.from(new Set(urls));
}

function extractSeoUrlsFromSource(content: string): string[] {
  const urls: string[] = [];
  // Match url="..." or url={'...'} or url={"..."}
  const re = /url\s*=\s*(?:\{\s*['"]([^'"]+)['"]\s*\}|['"]([^'"]+)['"])/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(content))) {
    const raw = m[1] || m[2];
    if (!raw) continue;
    try {
      const u = raw.startsWith('http') ? new URL(raw) : new URL(raw, 'https://snapfolioo.com');
      urls.push(u.pathname + (u.search || ''));
    } catch (e) {
      urls.push(raw);
    }
  }

  // Additionally, capture any literal full URLs present in the file (covers template literals and ternary expressions)
  const reFull = /https?:\/\/snapfolioo\.com[^\s'"`(){}<>]*/g;
  while ((m = reFull.exec(content))) {
    try {
      const u = new URL(m[0]);
      urls.push(u.pathname + (u.search || ''));
    } catch (e) {
      urls.push(m[0]);
    }
  }
  return Array.from(new Set(urls));
}

async function main() {
  console.log('Audit sitemap: lecture de fichiers...');
  const sitemapExists = await fs.stat(SITEMAP).then(() => true).catch(() => false);
  const sitemapUrls = sitemapExists ? extractLocsFromSitemap(await fs.readFile(SITEMAP, 'utf-8')) : [];

  const files = await walk(SRC);
  const seoUrlsSet = new Set<string>();
  const filesWithSeo: { file: string; urls: string[] }[] = [];

  for (const file of files) {
    const content = await fs.readFile(file, 'utf-8');
    if (content.includes('<SEO') || content.includes(' SEO(') || content.includes('SEO ')) {
      const urls = extractSeoUrlsFromSource(content);
      if (urls.length) {
        filesWithSeo.push({ file: path.relative(ROOT, file), urls });
        urls.forEach(u => seoUrlsSet.add(u));
      }
    }
  }

  const seoUrls = Array.from(seoUrlsSet).sort();
  const sitemapOnly = sitemapUrls.filter(u => !seoUrlsSet.has(u));
  const seoOnly = seoUrls.filter(u => !sitemapUrls.includes(u));

  const report = {
    sitemapExists,
    sitemapCount: sitemapUrls.length,
    seoFilesCount: filesWithSeo.length,
    sitemapUrls,
    seoUrls,
    sitemapOnly,
    seoOnly,
    filesWithSeo
  };

  await fs.mkdir(path.dirname(OUT_JSON), { recursive: true });
  await fs.writeFile(OUT_JSON, JSON.stringify(report, null, 2), 'utf-8');

  const mdLines: string[] = [];
  mdLines.push('# Sitemap Audit');
  mdLines.push(`Date: ${new Date().toISOString()}`);
  mdLines.push(`\n- sitemap exists: ${sitemapExists}`);
  mdLines.push(`- sitemap URLs: ${sitemapUrls.length}`);
  mdLines.push(`- files using <SEO>: ${filesWithSeo.length}`);
  mdLines.push('\n## URLs présentes dans sitemap mais sans <SEO> détecté');
  if (sitemapOnly.length === 0) mdLines.push('- Aucun.'); else sitemapOnly.forEach(u => mdLines.push(`- ${u}`));
  mdLines.push('\n## URLs utilisées dans <SEO> mais absentes du sitemap');
  if (seoOnly.length === 0) mdLines.push('- Aucun.'); else seoOnly.forEach(u => mdLines.push(`- ${u}`));
  mdLines.push('\n## Fichiers contenant <SEO> et URLs détectées');
  filesWithSeo.forEach(f => {
    mdLines.push(`- ${f.file}`);
    f.urls.forEach(u => mdLines.push(`  - ${u}`));
  });

  await fs.writeFile(OUT_MD, mdLines.join('\n'), 'utf-8');

  console.log('Audit terminé. Résultats écrits dans:');
  console.log(' -', OUT_JSON);
  console.log(' -', OUT_MD);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
