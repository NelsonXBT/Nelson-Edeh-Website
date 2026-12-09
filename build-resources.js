const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const resources = JSON.parse(fs.readFileSync(path.join(root, 'resources.json'), 'utf8'));
const template = fs.readFileSync(path.join(root, 'resource-template.html'), 'utf8');
const SHARED_KIT_UID = 'bee8dacc5f';
const slugs = new Set();

function getYouTubeVideoId(value) {
  let url;
  try { url = new URL(value); } catch { return ''; }
  if (url.protocol !== 'https:') return '';
  let videoId = '';
  if (url.hostname === 'youtu.be') videoId = url.pathname.split('/').filter(Boolean)[0] || '';
  else if (url.hostname === 'youtube.com' || url.hostname.endsWith('.youtube.com')) {
    videoId = url.searchParams.get('v') || url.pathname.split('/').filter(Boolean).pop() || '';
  }
  return /^[\w-]{11}$/.test(videoId) ? videoId : '';
}

function escapeAttribute(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

for (const resource of resources) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(resource.slug)) throw new Error(`Invalid resource slug: ${resource.slug}`);
  if (slugs.has(resource.slug)) throw new Error(`Duplicate resource slug: ${resource.slug}`);
  slugs.add(resource.slug);
  if (!['published', 'draft'].includes(resource.status || 'published')) throw new Error(`Invalid status for ${resource.slug}`);
  if (resource.videoUrl) {
    if (typeof resource.videoTitle !== 'string' || !resource.videoTitle.trim()) throw new Error(`Missing videoTitle for ${resource.slug}`);
    if (!getYouTubeVideoId(resource.videoUrl)) throw new Error(`Add a valid YouTube videoUrl for ${resource.slug}`);
  } else {
    if (typeof resource.title !== 'string' || !resource.title.trim()) throw new Error(`Missing title for non-video resource ${resource.slug}`);
    if (typeof resource.thumbnail !== 'string' || !/^\/assets\/[\w./-]+\.webp$/i.test(resource.thumbnail) || resource.thumbnail.includes('..')) {
      throw new Error(`Add a local WebP thumbnail under /assets/ for non-video resource ${resource.slug}`);
    }
    const thumbnailPath = path.resolve(root, resource.thumbnail.slice(1));
    if (!thumbnailPath.startsWith(`${path.join(root, 'assets')}${path.sep}`) || !fs.existsSync(thumbnailPath) || !fs.statSync(thumbnailPath).isFile()) {
      throw new Error(`Non-video thumbnail file was not found: ${resource.thumbnail}`);
    }
  }
  if (typeof resource.telegramUrl !== 'string' || !resource.telegramUrl.trim()) {
    throw new Error(`Add a Telegram channel or post URL for ${resource.slug}`);
  }
  let telegramUrl;
  try { telegramUrl = new URL(resource.telegramUrl); } catch { throw new Error(`Add a valid Telegram URL for ${resource.slug}`); }
  if (telegramUrl.protocol !== 'https:' || !['t.me', 'www.t.me'].includes(telegramUrl.hostname) || telegramUrl.username || telegramUrl.password || !telegramUrl.pathname.split('/').filter(Boolean).length) {
    throw new Error(`Add a valid Telegram channel or post URL for ${resource.slug}`);
  }
  if (resource.description !== undefined && typeof resource.description !== 'string') throw new Error(`description must be text for ${resource.slug}`);
  if (resource.mobileDescription !== undefined && typeof resource.mobileDescription !== 'string') throw new Error(`mobileDescription must be text for ${resource.slug}`);
}

const publishedResources = resources.filter((item) => (item.status || 'published') === 'published');
for (const resource of publishedResources) {
  const directory = path.join(root, resource.slug);
  fs.mkdirSync(directory, { recursive: true });
  const page = template
    .replaceAll('{{SLUG}}', escapeAttribute(resource.slug))
    .replaceAll('{{KIT_UID}}', SHARED_KIT_UID)
    .replaceAll('{{TELEGRAM_URL}}', escapeAttribute(resource.telegramUrl));
  fs.writeFileSync(path.join(directory, 'index.html'), page);
}
console.log(`Built ${publishedResources.length} published resource page(s) with the shared Kit form.`);
