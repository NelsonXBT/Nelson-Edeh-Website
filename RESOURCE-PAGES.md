# Video resource pages

This site uses static HTML, CSS and vanilla JavaScript. Add video details to `resources.json`, then run `node build-resources.js`. The script creates each published `/<slug>/` page from `resource-template.html`. `resources.js` reads the catalog to show the right title, thumbnail, video player and Telegram destination, and updates the searchable `/resources/` library.

The resource design, Nelson Edeh header, Telegram card, Inner Room card, Kit form and responsive styles are shared. Every page uses the same Kit form UID (`7b5a292c1d`); never add a Kit form ID to a resource entry or create a form for an individual video. The welcome page at `/welcome/` is separate and remains unchanged.

## Publish a new video

1. Add one object to the end of the `resources` array in `resources.json`:

   ```json
   {
     "slug": "cinematic-ai-film",
     "videoTitle": "How I Made a Cinematic AI Film",
     "videoUrl": "https://youtu.be/AbCdEfGh123",
     "telegramUrl": "https://t.me/NelsonEdehHQ/25",
     "description": "The prompts and resources used to make this cinematic AI film."
   }
   ```

   Required fields are `slug`, `videoTitle`, `videoUrl`, and the exact `telegramUrl` for the post containing the prompts. `description` is optional; when omitted, the page uses a short default description. The builder extracts the video ID from the YouTube URL. The page and resource library request YouTube thumbnails in this order: `maxresdefault`, `sddefault`, `hqdefault`, `mqdefault`, then `default`. It detects YouTube's small placeholder image and falls back to the next available size. No thumbnail upload or `videoThumbnail` field is needed for videos.

   Use a unique lowercase slug with letters, numbers and hyphens. The video URL must be a valid YouTube link. The Telegram URL must open the specific post, such as `https://t.me/ChannelName/25`.

2. Check that the four required values are present. Add `description` only if this video needs its own short resource-page description.

3. Run the builder from the repository root:

   ```sh
   node build-resources.js
   ```

   Entries are published by default. To keep an entry out of the public library while preparing it, add `"status": "draft"`; remove that status or set it to `"published"` when ready. Do not change or remove an existing entry when adding a new one.

4. Preview the site locally with a static server, then check `/<slug>/` and `/resources/`. Confirm the title, automatically loaded thumbnail, video playback, exact Telegram post, and shared Inner Room form. The builder checks required fields, valid URLs, duplicate slugs, and local WebP files for non-video entries before generating pages.
5. Deploy the repository using the site's usual static hosting process. The new page URL will be `https://nelsonedeh.com/<slug>/`, and it will appear in the resource library. No layout or per-video HTML editing is needed.

## New-video checklist

- [ ] Unique resource slug
- [ ] Video title
- [ ] YouTube video URL
- [ ] Exact Telegram post URL containing the prompts
- [ ] Short video-specific description, if needed

## Non-video resources

Non-video resources can still use a locally hosted WebP thumbnail. Put the image in `assets/` and add a `thumbnail` path such as `"thumbnail": "/assets/guide-cover.webp"`. A non-video entry needs `slug`, `title`, `thumbnail`, and its exact `telegramUrl`; `description` is optional. The builder checks that the WebP file exists before generating its page.

## Shared Kit form

All resource pages use the existing Inner Room inline Kit embed (`7b5a292c1d`) through the shared template. Kit continues to handle subscription collection and its existing confirmation behavior. The resource builder always inserts this same UID; no per-video Kit configuration is needed. Prompt access remains available through the resource-specific Telegram button.
