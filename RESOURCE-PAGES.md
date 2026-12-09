# Video resource pages

This site is a static HTML/CSS/JavaScript website. Resource content lives in `resources.json`; the shared design is in `resource-template.html` and `resources.css`. `resources.js` loads the catalog, displays the requested video details, wires its Telegram post link, and builds the searchable `/resources/` library. The existing homepage is unchanged. Its profile image appears in the shared resource header, while each resource's own `videoThumbnail` is used as the video image.

## Add a resource

Add an entry to `resources.json` with a unique lowercase slug, title, required `videoTitle`, optional `videoUrl` and `videoThumbnail`, description, optional `mobileDescription`, optional library `thumbnail`, Google Docs URL, exact Telegram post URL, publication status (`draft` or `published`), and creation date. The page displays the video title under “PROMPTS FOR THIS VIDEO” and displays `videoThumbnail` in a 16:9 frame. When `videoUrl` is set, the thumbnail shows a play control and loads the video inline when clicked. On mobile, `mobileDescription` can provide a shorter introduction before the Inner Room invitation; if omitted, the main `description` is used. The resource library uses `thumbnail` first and falls back to `videoThumbnail`. Add images under `assets/` and use site paths, such as `/assets/my-video.jpg`.

Then run `node build-resources.js` from the repository root and deploy the repository as usual. The script creates the static `/<slug>/` page from the shared template. Published entries appear in `/resources/`; draft entries do not. No per-page HTML editing is needed.

Telegram is the primary prompt-access option and appears before the email signup. Each Telegram card keeps its resource-specific post URL. Email signup is optional and appears afterward as “OPTIONAL · FREE”; it does not gate prompt access. The shared Kit embed ID and integration stay unchanged. The page updates the rendered Kit submit-button label to “Join My Inner Room” without replacing the Kit form, and states the email-use/removal policy in the card.

## Kit configuration

The supplied inline embed (`7b5a292c1d`) is the default and appears on each published page. Kit handles signup collection and its configured redirect. Since Kit configures redirects per form, add `"kitEmbedUid": "YOUR_KIT_FORM_UID"` to a resource when it uses a dedicated Kit form with that resource's Google Doc as its post-submit destination. This selects the right embedded form while keeping one shared page template. Keep the resource's exact Telegram destination in its `telegramUrl` field; the shared Telegram button reads that field at runtime.

The example `aifilm` Google Docs and Telegram destinations are deliberately marked placeholders and must be replaced before publishing to viewers.
