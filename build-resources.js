const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const resources = JSON.parse(fs.readFileSync(path.join(root, 'resources.json'), 'utf8'));
const template = fs.readFileSync(path.join(root, 'resource-template.html'), 'utf8');
const slugs = new Set();
for (const resource of resources) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(resource.slug)) throw new Error(`Invalid resource slug: ${resource.slug}`);
  if (slugs.has(resource.slug)) throw new Error(`Duplicate resource slug: ${resource.slug}`);
  slugs.add(resource.slug);
  if (!['published', 'draft'].includes(resource.status)) throw new Error(`Invalid status for ${resource.slug}`);
  if (!resource.title || !resource.videoTitle || typeof resource.heading !== 'string' || typeof resource.description !== 'string') throw new Error(`Missing required content for ${resource.slug}`);
}
for (const resource of resources.filter((item) => item.status === 'published')) {
  const directory = path.join(root, resource.slug);
  fs.mkdirSync(directory, { recursive: true });
  const kitUid = resource.kitEmbedUid || '7b5a292c1d';
  const safeTelegramUrl = String(resource.telegramUrl || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const page = template.replaceAll('{{SLUG}}', resource.slug).replaceAll('{{KIT_UID}}', kitUid).replaceAll('{{TELEGRAM_URL}}', safeTelegramUrl);
  fs.writeFileSync(path.join(directory, 'index.html'), page);
}
console.log(`Built ${resources.filter((item) => item.status === 'published').length} published resource page(s).`);
