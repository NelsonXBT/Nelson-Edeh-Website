# Video resource pages

This site is a static HTML/CSS/JavaScript website. Resource content lives in `resources.json`; the shared design is in `resource-template.html` and `resources.css`. `resources.js` loads the catalog, displays the requested resource, wires its Telegram post link, and builds the searchable `/resources/` library. The existing homepage and its profile image are reused as-is.

## Add a resource

Add an entry to `resources.json` with a unique lowercase slug, title, heading, description, optional image path, Google Docs URL, exact Telegram post URL, publication status (`draft` or `published`), and creation date. Set `placeholderLinks` to `true` while either URL is a placeholder. Add the thumbnail image under `assets/` and use its site path, such as `/assets/my-video.jpg`.

Then run `node build-resources.js` from the repository root and deploy the repository as usual. The script creates the static `/<slug>/` page from the shared template. Published entries appear in `/resources/`; draft entries do not. No per-page HTML editing is needed.

## Kit configuration

The supplied inline embed (`7b5a292c1d`) is the default and appears on each published page. Kit handles signup collection and its configured redirect. Since Kit configures redirects per form, add `"kitEmbedUid": "YOUR_KIT_FORM_UID"` to a resource when it uses a dedicated Kit form with that resource's Google Doc as its post-submit destination. This selects the right embedded form while keeping one shared page template. Keep the resource's exact Telegram destination in its `telegramUrl` field; the shared Telegram button reads that field at runtime.

The example `aifilm` Google Docs and Telegram destinations are deliberately marked placeholders and must be replaced before publishing to viewers.
