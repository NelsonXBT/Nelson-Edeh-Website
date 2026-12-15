# Build spec: nelsonedeh.com (personal brand site)

## 0. Source of truth
`index.html` in this folder is the finished reference. Reproduce it exactly: same layout, copy, colors, spacing, breakpoints and behavior. This document explains the intent so you can keep it intact while adapting it (for example, to Next.js or Astro). Do not redesign, "improve", add sections, or change copy.

## 1. Stack
- Static single page. Plain HTML, CSS and a few lines of vanilla JS. No framework required. If you port to a framework, output must be pixel-equivalent.
- Fonts (Google Fonts): Bricolage Grotesque (500, 700; headings) and Inter (400, 500, 600; body).
- Structure if you split files: `index.html`, `styles.css`, `main.js`, `assets/`.
- Images live in `assets/`. Do not inline base64. Keep `alt` text.

## 2. Brand tokens
| Token | Hex | Use |
|---|---|---|
| Gold | #C8A15A | primary accent: buttons, underlines, borders |
| Gold light | #E6C887 | gradient highlight, gold text on dark |
| Gold deep | #A67C2E | gradient base, large type, borders only |
| Gold text | #8A6420 | small gold text on light (eyebrows). Use this instead of Gold deep for small text |
| Crimson | #8E1B2E | secondary accent: hero photo panel, contact glow, logo dot |
| Crimson tint | #D8566B | crimson text on dark backgrounds only |
| Ivory | #FAF7F1 | main background |
| Sand | #F1EBDF | alternate section background |
| Line | #E4DCCB | borders and dividers |
| Muted | #5E574D | body text on light |
| Warm black | #15110D | dark sections, headline text (never pure black) |
| Cream | #F4EEE3 | text on dark sections (never pure white) |
Usage split: about 60% ivory and sand, 25% warm black, 10% gold, 5% crimson. Gold leads, crimson supports.
Buttons: gold gradient `135deg, #E6C887, #C8A15A 45%, #A67C2E`, text `#1A1206`, pill radius, soft gold shadow.
Dark mode: follow `prefers-color-scheme`. Light tokens flip to bg `#12100D`, sand `#1A1713`, ink `#F4EEE3`, muted `#B6AD9D`, line `#2C2721`. The dark bands (Services, Contact) stay the same in both modes.
Note: eyebrow labels in `index.html` still use Gold deep (#A67C2E). Change `.eyebrow` color to Gold text #8A6420 (accessibility fix not yet applied in the file).

## 3. Sections, in order (copy is final; keep typographic apostrophes ’)
1. **Sticky header** (blur backdrop, hairline bottom border, height 78px). Logo "NELSON EDEH." (spaced caps, final dot crimson). Links: Work, About, Services, Contact. Right: outlined pill button "Learn" (1.5px ink border; fills ink on hover).
2. **Hero** (background: warm orange radial glow top right, faint crimson glow bottom left, on ivory).
   - Eyebrow: AI MEDIA SPECIALIST & FILMMAKER
   - H1: Films, commercials and visuals, made with AI and directed like cinema. (Bricolage 600, clamp(2.1rem,3.6vw,3.5rem), line-height 1.1, max-width 14em. NOTE: owner plans to shorten this later, so keep it in one easy place.)
   - Subtext: High-fidelity narrative films and commercials, built with AI-powered workflows.
   - Buttons: gold pill "Work with me" (to #contact) and text link "See my work →" (to #work)
   - Portrait `hero-portrait.jpg`: 4:5, radius 30px, crimson gradient panel offset behind it (down and right), three floating white pills over its lower left: AI Filmmaking, Commercials, AI Visual Media.
   - Socials row directly under the buttons on desktop, directly under the portrait on mobile. Order: YouTube, Facebook, Instagram, TikTok. 48px outlined circles, inline SVG icons.
3. **Selected work** (sand background). Eyebrow "Selected work", H2 "Stories. Images. Experiences.", right text "A selection of films and experiments made with an eye for story." Tabs: ALL WORK, FILMS, COMMERCIALS, AI VISUALS (filter the cards; gold underline on active). 2-column grid:
   - Ring Road Drop Off (poster, "View film" pill bottom right, hover lifts 6px). Meta: Short film · AI animated film. Text: A late-night keke driver realises his last passenger isn’t who she seems.
   - Unreconciled (poster). Meta: Short film · AI-assisted drama. Text: A couple’s turbulent marriage meets the quiet pressure of court-ordered counselling.
   - Dashed gold placeholder card (Commercials): Stories for brands, made to be felt. / Commercial work will be featured here as projects are released.
   - Dashed gold placeholder card (AI visuals): Worlds beyond the expected. / Visual explorations and experiments will be featured here soon.
   - Credit line: Films produced through Nadidove Films
   The placeholders are intentional (site is pre-launch). Do not remove.
4. **Services** (warm black background with a faint gold glow top right, cream text). Eyebrow "What I do", H2 "Ideas shaped into moving images.", 3 cards with 3px gold top border: AI Filmmaking (For storytellers), Commercials (For brands), AI Visual Media (For any idea). Copy in `index.html`. Gold "Work with me" button below.
5. **About** (ivory). Left: `about-portrait.jpg` (white-backdrop photo) on a warm gold radial panel with `mix-blend-mode: multiply`, radius 30px. Right: eyebrow "A little about me", H2 "Hi, I’m Nelson.", lead and two paragraphs (copy in `index.html`), link "More on YouTube →".
6. **Contact** (warm black with crimson radial glow at top, centered). Eyebrow "Have an idea in mind?", H2 "Let’s create something remarkable.", line, gold button "Start a conversation" (mailto). Footer row: email left, links right (YouTube, Facebook, Instagram, TikTok).

## 4. Responsive (breakpoint 900px)
- Hero order on mobile: text first, then portrait, then socials.
- Header: logo left; "Learn" pill and a round menu button right. The menu button opens a dropdown with Work, About, Services, Contact. Close it when a link is tapped.
- Hero buttons become full width stacked, with "See my work" centered below.
- Work grid, services cards and about section become single column. Footer stacks and centers.
- No horizontal scroll at any width (320px and up).

## 5. Behavior
- Smooth anchor scrolling; `scroll-padding-top` clears the sticky header.
- Tab filtering as in `main.js` section of `index.html`.
- Hover: gold button lifts 2px and brightens; poster cards lift 6px.
- No other motion. Respect `prefers-reduced-motion`.

## 6. Quality bar
Visible focus rings (3px gold-deep outline), alt text on all images, semantic landmarks (`header`, `main`, `section`, `footer`), contrast at least 4.5:1 for small text, Lighthouse accessibility 95+.

## 7. Placeholders the owner must replace (do not invent values)
- All `href="#"`: YouTube, Facebook, Instagram, TikTok, View film (x2), Nadidove Films, More on YouTube, Learn.
- Contact email: currently `hello@nelsonedeh.com`; confirm against `contact@nelsonedeh.com` used on the old site.
- Posters are cropped from screenshots. Swap for original files at 16:10 or higher resolution.
- `assets/originals/` has the full-resolution portraits for re-exporting if needed.

## 8. Acceptance checklist
- [ ] Desktop and mobile match `index.html` side by side
- [ ] Copy is identical, character for character
- [ ] Colors match the token table
- [ ] Socials order is YouTube, Facebook, Instagram, TikTok everywhere
- [ ] Menu, tabs and anchors work
- [ ] No horizontal scroll at 320px
- [ ] Dark mode renders correctly

## 9. Prompt to give Codex
"Read BUILD-INSTRUCTIONS.md and index.html in this folder. Rebuild the site exactly as specified, using the assets folder. Treat index.html as the visual source of truth. Do not change copy, colors, layout or sections. List anything you could not reproduce exactly."
