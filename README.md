# Lucas Mathis Art — Jekyll

The site's design is a local Jekyll theme: layouts, includes, CSS and JavaScript live in this repository. No theme gem, CMS or runtime server is required in production. Page and article bodies remain hand-authored HTML.

## Local setup

Install a recent Ruby (verified locally with Ruby 4.0; GitHub Actions builds with Ruby 3.3) and Bundler, then:

```sh
cd /Users/lucasmathis/lucathis67.github.io
git switch dev
bundle config set --local path vendor/bundle
bundle install
```

Dependencies stay in the ignored `vendor/bundle` folder. Commit `Gemfile.lock`, not `vendor/` or `.bundle/`.

## Preview and build

```sh
bundle exec jekyll serve --livereload
```

Open http://127.0.0.1:4000. Stop with Ctrl+C. Restart after editing `_config.yml`.

```sh
bundle exec jekyll build
bundle exec jekyll doctor
bundle exec jekyll clean
```

`build` writes the publishable static site to `_site/`. `clean` removes generated output and caches, not your source files. Do not commit `_site/`. To test a repository subpath:

```sh
bundle exec jekyll serve --baseurl /preview
```

Open http://127.0.0.1:4000/preview/.

### Preview on a phone

The phone must be on the same Wi-Fi network as the Mac. Serve the site on the local network rather than on the Mac alone:

```sh
bundle exec jekyll serve --livereload --host 0.0.0.0
```

Find the Mac's address on the network (`en0` is the Wi-Fi on most Macs; try `en1` if nothing is printed):

```sh
ipconfig getifaddr en0
```

On the phone, open `http://<that address>:4000`, for example http://192.168.1.23:4000. Pages reload on their own after each change, as on the Mac. If macOS asks whether Ruby may accept incoming connections, allow it; if the page does not load, check the firewall in System Settings › Network › Firewall. The absolute addresses in the page's metadata (canonical link, Open Graph) point to `0.0.0.0` during this preview, which is harmless.

To inspect the page on an iPhone from the Mac: on the iPhone, Settings › Apps › Safari › Advanced › Web Inspector; connect it to the Mac with a cable, then, in Safari on the Mac, Develop › (the iPhone's name) › the page. Safari's Develop menu is enabled in Safari › Settings › Advanced.

## Where to edit

- `_config.yml`: domain, baseurl, contact details and shared text.
- `_data/navigation.yml`: menu labels and destinations; active-page styling is automatic.
- `_layouts/default.html`: shared document shell.
- `_layouts/page.html`, `article.html`, `profile.html`: page variants.
- `_includes/`: metadata and structured data (`head.html`, `schema.html`), header, navigation, footer, contact invitation, homepage and Portfolio cards, article navigation, photo viewer, ornament and optional image component.
- `assets/css/styles.scss` and `_sass/`: styling, compiled by Jekyll into `/assets/css/styles.css`.
- `assets/js/`: existing behaviour.
- `index.html`: manually selected homepage cards and HTML introductions.
- `prestations.html`, `a-propos.html`, `contact.html`, `mentions-legales.html`: metadata followed by editable HTML content.
- `articles/*.html`: metadata followed by editable HTML reportage content.
- `portfolio.html`: an automatically generated index of pages using `layout: article`.

The `title` field is the browser/search title; `heading` is the visible page heading. `permalink` controls the public URL. Existing URLs are retained.

## Add an article

```sh
cp templates/article.html articles/mon-reportage.html
mkdir -p images/mon-reportage
```

Update its metadata, image paths and HTML. Replace the placeholder images with actual files. Use a unique permalink matching the article filename. There is no date-based filename requirement: articles are ordinary HTML pages, not Jekyll posts.

Front matter used by the existing articles (see `articles/mariage-cathedrale-strasbourg.html`):

- `publication_order` (unique number, higher is more recent), `title`, `heading`, `description`, `permalink`;
- `date` (YYYY-MM-DD, the date of its first commit; its month and year are shown at the top of the article) and, later, `last_modified_at`: used by the structured data and `sitemap.xml`;
- `category`, `location`, `cover_image`, `cover_alt` and `accroche` (the one-sentence standfirst of the homepage and Portfolio cards);
- optional: `og_title`, `og_description`, `og_image`, `og_type`;
- optional « page d'album » opening (as on À propos): `opening_image`, `opening_alt`, `opening_width`, `opening_height`, `opening_portrait: true` for an upright photograph, and `chapeau` (the standfirst under the title). Without `opening_image`, the article opens on its title alone.

The template lists all of them (the opening fields commented out). The month and year of `date` appear in the kicker at the top of the article (`_includes/kicker.html`; not on the homepage and Portfolio cards), and the newest article's month and year follow « À la une » on the homepage.

Then make the WebP versions of the new photographs, from the root of the site:

```sh
sh scripts/vignettes.sh
```

It writes, at quality 80 or more (never less), `photo-400.webp`, `photo-800.webp`, `photo-1600.webp` and `photo-2400.webp` (only the widths the original reaches, plus its own width when it falls in between) next to each JPEG of `images/`, and skips the ones that already exist. It needs `cwebp`, installed once with `brew install webp`. Keep writing ordinary `<img src="/images/…/photo.jpg">` tags: at build time, `_plugins/images-webp.rb` adds `srcset` (the WebP versions), `sizes` (deduced from the block: photo row, photo and text, homepage card…). The JPEG stays in `src` as a fallback and in Open Graph images, and the photo viewer opens it at full size (no second compression of the large print). An image that already has a `srcset`, or its own `sizes`, keeps it.

Write image rows and text blocks directly in HTML, including your own attributes. For repeated image markup, the optional helper is:

```liquid
{% include image.html src="/images/mon-reportage/photo-02.jpg"
   alt="Description" width=1600 height=1067 loading="lazy" %}
```

It supports `class`, `sizes` and `srcset`; srcset URLs are supplied literally, so include the correct deployment base path yourself when using them. For full control, use an ordinary `<img>` element. Wrap internal `href` and `src` paths with `relative_url`, for example:

```html
<a href="{{ '/contact.html' | relative_url }}">Me contacter</a>
```

The article appears automatically on the Portfolio (`/portfolio.html`). To feature it on the homepage, copy an existing `capture` + `article-card.html` include in `index.html` and update its fields and HTML summary. Selection and ordering remain manual.

## Add a standard page

Create `ma-page.html` with front matter:

```yaml
---
layout: page
title: "Ma page | Lucas Mathis Art"
heading: "Ma page"
permalink: /ma-page.html
---
```

Write its body in HTML below the closing `---`. Add an entry in `_data/navigation.yml` if it belongs in the main menu. For the About/Contact presentations, see `a-propos.html` (album page, `_sass/_album.scss`) and `contact.html` (front page grid, `_sass/_profile.scss`); both use the `profile` layout and their own `main_class`.

## GitHub Pages

The site is published by GitHub Actions (`.github/workflows/pages.yml`, Pages source: GitHub Actions). The workflow builds pushes to `main` and pull requests **to `main`**, and deploys **only pushes to `main`**: whatever reaches `main` is online. A pull request to `dev` triggers no build, so build locally to check it. The workflow still lists the old `migration/jekyll` branch among its push triggers; that branch no longer exists, so the entry has no effect. Nothing is published by local builds.

Usual flow: work on `dev` (or an `article/…` branch), then a pull request from `dev` to `main`. `CNAME` keeps the custom domain `www.lucathis.art`. Do not publish the repository source as plain HTML: Jekyll must generate `_site` first.

## Routine commands

```sh
git switch dev
git switch -c article/mon-reportage
bundle exec jekyll serve --livereload
# After editing and checking:
bundle exec jekyll build
git status
git add articles/mon-reportage.html images/mon-reportage index.html
git commit -m "Add new reportage"
git push -u origin article/mon-reportage
```

Use your usual review/merge process. These commands do not merge or publish anything on their own.

## Styling system

Edit `assets/css/styles.scss` only to change the stylesheet's module order. Jekyll's existing Sass support compiles it automatically; no npm command or additional dependency is needed. The public stylesheet URL remains `/assets/css/styles.css`. Do not recreate a source `styles.css` alongside `styles.scss`, because both would target the same output file.

| Source | Responsibility |
| --- | --- |
| `assets/css/fonts.css` | Local font declarations, included in the compiled stylesheet |
| `_sass/_tokens.scss` | Shared colours, border, fonts, spacing scale, content width and mobile gutter |
| `_sass/_breakpoints.scss` | Shared responsive mixins: `mobile`, `tablet-and-below`, `tablet-only` |
| `_sass/_base.scss` | Document flow, typography, links and footer |
| `_sass/_header.scss` | Brand title, subtitle and the header's grid |
| `_sass/_navigation.scss` | Desktop menu and inline navigation fallback |
| `_sass/_editorial.scss` | Homepage front page, story cards, article text and photograph arrangements |
| `_sass/_article-navigation.scss` | Previous and next stories at the end of an article |
| `_sass/_portfolio.scss` | Portfolio, as a magazine contents page |
| `_sass/_album.scss` | « Page d'album »: À propos and article openings, chapters and photo plates |
| `_sass/_profile.scss` | Contact page (front page grid, side card) |
| `_sass/_services.scss` | Prestations page (offers, inclusions, steps, FAQ) |
| `_sass/_landing.scss` | Homepage lede, services row and About excerpt |
| `_sass/_mobile-menu.scss` | Mobile dialog (paper and ink, linen bottom strip, rise from the bottom, current-page arrow), controls and keyboard focus |
| `_sass/_closing.scss` | Shared closing invitation, primary action and footer |
| `_sass/_linen.scss` | The linen-bound page mixin (`linen.page($edge)`), see « Linen » below |
| `_sass/_photo-viewer.scss` | Photograph viewer (album page) |
| `_sass/_masthead.scss` | Fixed header (shrinking on wide screens) and its double rule |
| `_sass/_type-mobile.scss` | Type scale on phones (sizes from `_tokens.scss`) |
| `_sass/_title-fonts.scss` | Title faces: EB Garamond for titles, Cormorant Garamond for the brand name and page titles |
| `_sass/_motion.scss` | Animation keyframes and content animation |

### Conventions

- Keep selectors flat. Existing HTML class names remain supported, so articles can still be composed manually.
- Keep responsive overrides beside the component they change, using the shared mixins rather than copying breakpoint numbers.
- The layout is desktop-first: tablet-and-below applies through 1400px, mobile through 800px, and tablet-only from 801px through 1400px. Keep the 800px boundary aligned with `assets/js/photo-viewer.js`, and the 1200px menu boundary (`$nav-hamburger-max`) with `NAV_HAMBURGER_QUERY` in `assets/js/script.js`.
- Use `var(--color-...)`, `var(--border-default)` and `var(--space-...)` for shared design decisions. The spacing scale is 5, 10, 24, 30, 32, 40 and 48px, plus the vertical rhythm (`--space-section`, `--space-block`…). The mobile gutter is 24px and the reading width is capped at 600px. The linen colour is `--color-linen`. Type sizes, image ratios and component-specific geometry remain explicit rather than borrowing spacing values.
- The root font size stays at 17px (106.25%) across breakpoints. Reading text uses rem; headings adapt with clamp(). Review all three layouts when changing typography.
- The `photo-row` class provides equal-width images. `photo-row-vh` and `photo-row-hv` use portrait/landscape flex weights to align their heights on desktop; all variants stack on mobile.
- Header/navigation selectors and JavaScript state classes (`has-mobile-menu`, `article-warm`, `is-closing`, `pointer-open`, `menu-open`) are part of the existing behaviour. Keep those contracts when extending components.
- Preserve focus indicators, the no-JavaScript navigation fallback and reduced-motion rules.

For a new component with responsive styles:

```scss
@use "breakpoints" as bp;

.my-component {
  padding: var(--space-6);
}

@include bp.mobile {
  .my-component {
    padding: var(--gutter-mobile);
  }
}
```

Add its module to `assets/css/styles.scss` with `@use`. Component modules follow the foundations; mobile-menu enhancements follow navigation. Preview with `bundle exec jekyll serve --livereload`, and run `bundle exec jekyll build` before publishing.

## Current pages and design

- `index.html`: homepage with the shared header, its H1 (« Photographe de couples & mariages à Strasbourg », `subtitle` in `_data/translations.yml`; shown by the header's subtitle above 800 px), a short lede, the newspaper-style front page (« À la une ») with manually selected articles, the services row, an About excerpt and the shared contact section.
- `portfolio.html`: automatically generated Portfolio (« Au fil des rencontres »), newest `publication_order` first, laid out as a magazine contents page (one full-width story, then a pair), without filters.
- `articles.html` and `archives.html`: redirects to `/#a-la-une` and `/portfolio.html`, kept for old links.
- `prestations.html`: hand-authored services page; About and Contact share the profile layout.

`_sass/_landing.scss` styles homepage content; `_sass/_header.scss` styles the shared masthead. The former Glide carousel was removed on 25 November 2026 and remains available in the git history.

Navigation labels and destinations come from `_data/navigation.yml`. Every page shares one fixed header: brand title centred, Accueil, Portfolio and Prestations on its left, À propos and Contact on its right; above 1200 px the links line up with the edges of the central content column. Its bottom line is a double fine rule (a single one on mobile, up to 800 px). On the homepage it opens large and slims down as soon as the page scrolls; up to 1200 px it keeps its height (`_sass/_masthead.scss`). Up to 1200 px (phones and tablets) the header has no subtitle: the homepage's H1 (`.home-title` in `index.html`) is an ordinary page title, set like the other pages' H1 (centred, Cormorant Garamond), that scrolls with the page; the two editorial rules follow the italic lede. Above 1200 px that H1 is hidden on screen and its words are shown by the header's subtitle (`aria-hidden`). The text under each main page's H1 is in italics at every width, with one rule (that of the standfirst). The same page top is used on phones by Portfolio, Prestations, À propos and Contact, with a Source Sans label above the H1, shown at every width (`.page-top-eyebrow`); the two rules (`.page-top-mark`) exist on phones only (`_sass/_page-top.scss`). The homepage's About block has an « À propos » label above its title. Up to 1200 px the links give way to the shared dialog menu. The shared contact invitation is `_includes/contact-invitation.html`.

The active design uses warm ivory, brown charcoal text and the shared paper texture, with light linen as its signature accent (see « Linen » below). Shared colours, typography, spacing and texture size live in `_sass/_tokens.scss`; saved palette comparisons remain in `_design/palettes.json` as references only.

For new articles, set a unique numeric `publication_order` in front matter. The Portfolio updates automatically; the homepage front page selection remains manual. `heading` supplies the article title in its page, homepage card and Portfolio entry. `category`, `location`, `cover_image` and `cover_alt` provide supporting metadata. Image includes and the article template remain available for future content.

## Fine-art photograph viewer

Article pages automatically collect the images inside `.reportage-content` in their existing reading order. Clicking a photograph, or focusing it and pressing Enter/Space, opens that article's own slideshow. No separate image list is required. The album wraps at either end and supports previous/next buttons, arrow keys, Home/End, Escape, background-click dismissal and horizontal touch swipes.

The native modal dialog makes the background inert. Tab and Shift+Tab remain within its controls; closing returns focus to the original photograph without scrolling. Without JavaScript or native dialog support, article photographs retain their normal static presentation. The viewer script loads only for `layout: article` pages.

- `_includes/photo-viewer.html`: shared dialog and controls.
- `assets/js/photo-viewer.js`: album collection, loading, keyboard/touch handling and responsive print sizing.
- `_sass/_photo-viewer.scss`: the album page.

Images remain uncropped. Since 27 November 2026 the viewer is an album page: the whole window is the site's paper inside a thin, even, plain linen edge, the photograph is printed on the page with generous margins and no mat, and every control, the title and the photograph's number (bottom right, still visible when the controls fade at rest) are printed in rich ink. On the wall, the story's title is set apart by the editorial double rule and the prints scroll beneath the white top band. The former dark gallery (wood wall, matted prints), the earlier linen versions and the unused options (two-page spreads, slow page turn, mat) were removed on 28 November 2026 and remain in the git history.

The viewer opens the original JPEG at full size (the page itself shows the WebP versions) and preloads the neighbouring photographs, so that moving from one to the next is immediate.

Optional manual HTML attributes:

```html
<img src="{{ '/images/example.jpg' | relative_url }}"
     data-viewer-src="{{ '/images/example-full-size.jpg' | relative_url }}"
     alt="Description" width="1600" height="1067">
```

`data-viewer-src` selects an alternative full-size image. Add `data-no-viewer` to opt an image out. Images already inside links or buttons keep their authored actions and are not turned into gallery triggers.

The viewer opens at every width. Up to **800px** (aligned with `_sass/_breakpoints.scss`), it shows a lighter phone version: the same album page with a thinner linen edge, a swipe to move between photographs, no arrows and no wall overview. Narrowing the window while the wall is shown returns to the current photograph. The independent mobile navigation breakpoint remains unchanged.

The page is the site's own paper: a very faint, seamless grain from `assets/textures/fine-art-paper.svg` (generated locally with SVG noise, no external requests; its intensity can be adjusted through the SVG's component-transfer values). The photograph sits on it as it is, with a plain white backing, no mat, no shadow, no texture overlay or filter. Moving from one photograph to the next slides the old one away while the new one arrives; there is no movement when reduced motion is requested.

## Linen

Light linen (`assets/textures/album-linen.webp`, « Rough Linen » from Poly Haven, CC0, recoloured to natural flax) evokes the cloth of a bound wedding album. It is part of the art direction, and kept rare:

- An **album page** is a thin, even, plain linen edge on all four sides (no line at the edge of the paper and no mitred corners since 28 November 2026), the site's paper inside, and ink for controls and text. Use the `linen.page($edge)` mixin from `_sass/_linen.scss` rather than copying it.
- In use: the photograph viewer, the contact invitation, the bottom strip of the footer (full window width, no rule above it) and the bottom strip of the mobile menu (e-mail and Instagram).
- Tried and set aside: a linen band under the header (replaced by the double rule), a linen frame around the price row of Prestations and a linen frame around the whole mobile menu.

## English version

The site was bilingual from 26 to 27 November 2026, French only until 28 November 2026, then bilingual again (British English, `en_GB`), brought up to date with the French content of that day.

- English pages live in `en/` with English file names (`/en/services.html`, `/en/articles/strasbourg-cathedral-wedding.html`…). The `defaults` in `_config.yml` give them `lang: en`; everything else is `lang: fr`.
- Each English page carries the same `ref` as its French version. The FR / EN switcher (`_includes/language-switch.html`) uses it to link to the other language, as do the `hreflang` alternates in `_includes/head.html` and `sitemap.xml` (French is `x-default`).
- The switcher closes the right-hand list of the header (after the Contact button); below 1200px, `script.js` moves it into the linen strip of the mobile menu.
- Interface strings and the menu are keyed by language in `_data/translations.yml` and `_data/navigation.yml`: keep the same keys in both languages.
- Lists of stories (homepage date, portfolio, end-of-article navigation) only show pages of the current language.
- When a French text changes, update its English version. A new article needs an English twin in `en/articles/` with the same `ref`, `date`, `publication_order` and album fields (`opening_image`…).
- The English legal notice is a translation for information; the French page is the reference text.

## Search and sharing metadata

`_includes/head.html` emits canonical URLs, descriptions, Open Graph and Twitter cards for every page. Titles and descriptions use page front matter, with site defaults as a fallback. Sharing images are chosen in this order: `og_image`, `cover_image`, then the site's default image. Article layouts automatically use `og:type=article`; other pages use `website`. Existing `og_title`, `og_description`, `og_type` and `og_image_alt` overrides remain supported. Supply an accurate `og_image_alt` when selecting a custom sharing photograph.

`sitemap.xml` automatically includes pages with layouts except those marked `noindex`; `robots.txt` points to it. Keep the legal page's `noindex` metadata rather than blocking crawling, so search engines can read that directive. Canonicals use `site.url` and `site.baseurl`. Verify production URLs with `JEKYLL_ENV=production bundle exec jekyll build`; local preview builds may use localhost URLs.

### Validated typography

The site locally hosts EB Garamond for titles and reading text, Cormorant Garamond for the brand name and the page titles (H1), and Source Sans 3 for supporting text and controls (its italic only marks the current page in the mobile menu). Variable files cover the declared weights; each family retains its license. `assets/css/fonts.css` registers them, `_sass/_tokens.scss` defines the active families (`--font-display`, `--font-brand`), shared paragraph sizing and brand scale, and `_sass/_title-fonts.scss` sets which titles use which face. Retired DM Sans assets have been removed.
