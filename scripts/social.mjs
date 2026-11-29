import { readFile, writeFile } from 'node:fs/promises';

const publicUrl = process.env.SITE_URL?.trim();
if (publicUrl) {
  const base = new URL(publicUrl);
  if (!['https:', 'http:'].includes(base.protocol) || base.search || base.hash || base.username || base.password) {
    throw new Error('SITE_URL должен быть публичным HTTP(S) адресом сайта без параметров.');
  }
  base.pathname = base.pathname.replace(/\/?$/, '/');
  const index = new URL('../dist/index.html', import.meta.url);
  const escapeAttribute = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  const html = await readFile(index, 'utf8');
  await writeFile(index, html.replace(
    '<meta property="og:image" content="./assets/preview.jpg">',
    `<meta property="og:url" content="${escapeAttribute(base.href)}">\n  <meta property="og:image" content="${escapeAttribute(new URL('assets/preview.jpg', base).href)}">`,
  ));
}

