# Lucas Mathis Art — Jekyll site

Source of www.lucathis.art. The design is a local Jekyll theme: layouts, includes, Sass and JavaScript live in this repository. There is no theme gem, CMS or server in production. Page and article bodies are hand-written HTML.

This README covers how to run, edit and publish the site. The design decisions, their history and the editorial voice are recorded in `CLAUDE.md`.

## Setup

Install a recent Ruby (verified locally with Ruby 4.0; GitHub Actions builds with Ruby 3.3) and Bundler, then:

```sh
cd /Users/lucasmathis/lucathis67.github.io
git switch dev
bundle config set --local path vendor/bundle
bundle install
```

Dependencies stay in the ignored `vendor/bundle` folder. Commit `Gemfile.lock`, not `vendor/` or `.bundle/`.

To make the WebP versions of new photographs, install `cwebp` once: `brew install webp`.

## Preview and build

```sh
bundle exec jekyll serve --livereload
```

Open http://127.0.0.1:4000. Stop with Ctrl+C. Restart after editing `_config.yml` or a file in `_plugins/`.

```sh
bundle exec jekyll build                       # writes the static site to _site/
JEKYLL_ENV=production bundle exec jekyll build # checks the production URLs
bundle exec jekyll doctor
bundle exec jekyll clean                       # removes _site/ and caches, not sources
```

Never edit or commit `_site/` or `.jekyll-cache/`. To test a repository subpath: `bundle exec jekyll serve --baseurl /preview`, then http://127.0.0.1:4000/preview/.

Check every change at three widths, phone first: 375 px, 800 px (the phone limit) and 1440 px.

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

## Publishing

GitHub Actions publishes the site (`.github/workflows/pages.yml`, Pages source: GitHub Actions). The workflow builds pushes to `main` and pull requests to `main`, and deploys only pushes to `main`: **whatever reaches `main` is online.** A pull request to `dev` triggers no build, so build locally to check it. (The workflow still lists the old `migration/jekyll` branch; it no longer exists, so the entry has no effect.) `CNAME` keeps the domain `www.lucathis.art`.

Usual flow (since 3 December 2026): each development task gets its own branch, `features/<feature-name>`, created from `main` on Lucas's Mac. Work and commits happen there, then a pull request from `features/…` to `dev`, then from `dev` to `main`.

```sh
git switch dev
git switch -c article/mon-reportage
bundle exec jekyll serve --livereload
# After editing and checking:
bundle exec jekyll build
git status
git add articles/mon-reportage.html en/articles/my-story.html images/mon-reportage index.html en/index.html
git commit -m "Nouveau reportage"
git push -u origin article/mon-reportage
```

## Where things are

| Path | Contents |
| --- | --- |
| `_config.yml` | Domain, contact details, business data for the structured data (`business`), front-matter defaults, files left out of the site (`exclude`) |
| `_data/navigation.yml` | Menu, one list per language (`side` and `cta` keys) |
| `_data/translations.yml` | Interface text per language (same keys in `fr` and `en`), month names |
| `_layouts/` | `default` (document shell), `page`, `article`, `profile` (About and Contact) |
| `_includes/` | Head and metadata (`head.html`, `schema.html`), header and menu, homepage cover (`home-cover.html`), cards (`article-card.html`), kicker (`kicker.html`), contact invitation, article navigation, photo viewer, ornaments, image helper |
| `_plugins/` | `typographie.rb` (French typography at build time), `images-webp.rb` (adds `srcset` and `sizes` to every `<img>`) |
| `_sass/`, `assets/css/styles.scss` | Styles, compiled to `/assets/css/styles.css` (see « Styling system ») |
| `assets/js/` | `script.js` (header, menu, homepage cover, FAQ…), `photo-viewer.js` |
| `index.html`, `en/index.html` | Homepage (see « Homepage ») |
| `articles/`, `en/articles/` | Stories (see « Articles ») |
| `portfolio.html` | Portfolio, generated from every `layout: article` page |
| `prestations.html`, `a-propos.html`, `contact.html`, `mentions-legales.html` | Hand-written pages; English versions in `en/` |
| `articles.html`, `archives.html` | Redirects kept for old links |
| `templates/article.html` | Starting point for a new story |
| `scripts/vignettes.sh` | Makes the WebP versions of the photographs |
| `images/` | Photographs (JPEG originals and their WebP versions) |

In every page's front matter, `title` is the browser and search title, `heading` the visible title, `permalink` the public URL. Keep existing URLs.

## Webmaster guide

### Writing text

Write ordinary text in the HTML: at build time, `_plugins/typographie.rb` turns straight apostrophes between letters into ’ and, on French pages, the spaces you type before `;` `!` `?` `»` and after `«` into thin non-breaking spaces (a non-breaking space before `:`). Write « » guillemets and accents on capitals (À, É) yourself.

Wrap internal links and image paths in `relative_url`:

```html
<a href="{{ '/contact.html' | relative_url }}">Me contacter</a>
```

Internal links end with →, external ones (Instagram) with ↗. Every photograph needs a precise, descriptive `alt`, and its `width` and `height`.

**Every French change has an English counterpart** in `en/` (British English). See « English version ».

### Homepage

`index.html` (and `en/index.html`, with the same structure) has `home_cover: true` in its front matter: the header stays thin and draws its rule only once the cover has scrolled away. The page is, in order: the cover, the « Portfolio » row of three stories, the About excerpt, the services row and the contact invitation.

**The cover** is set by the `home-cover.html` include at the top of the file:

```liquid
{% include home-cover.html
  image="/images/mariage-laure-et-nicolas/laure-nicolas-13.jpg"
  image_alt="…" image_width=2400 image_height=1350
  image_mobile="/images/mariage-laure-et-nicolas/laure-nicolas-15.jpg"
  caption="Laure et Nicolas, le jour de leur mariage, à Strasbourg"
  lede="Des histoires d'amour photographiées avec une approche discrète & bienveillante."
  cta="Écrire à Lucas"
  more="Lire leur histoire"
  more_url="/articles/mariage-laure-et-nicolas.html"
%}
```

- `image`: a landscape photograph, at least 2400 px wide, shown on tablets and computers. Its framing adapts to the screen (the whole cover fits the first screen on landscape screens), so keep the faces away from the edges.
- `image_mobile`: an upright photograph for phones. Its `-400.webp` and `-800.webp` versions must exist (run `scripts/vignettes.sh`).
- `caption`: the small italic caption at the bottom right of the photograph, plain text (hidden on phones). An optional `caption_url` would turn it into a link.
- `lede`, `cta`, `more`, `more_url`: the introduction and the two links. `more` (« Lire leur histoire ») leads to the story the cover photograph comes from: change `more_url` whenever you change the cover photograph. The H1 is not set here: it is `subtitle` in `_data/translations.yml`. The « Écrire à Lucas » button leads to the Contact page.

**Portfolio** (the row below the cover) shows, by hand, the three stories that follow the cover's, most recent first: the cover shows the latest story, so it is never repeated in a card. Each card is one `article-card.html` include in `<div class="une-cards">`:

```liquid
{% assign article = site.pages | where: 'url', '/articles/mariage-laure-et-nicolas.html' | first %}
{% include article-card.html compact=true
  image="/images/mariage-laure-et-nicolas/laure-nicolas-14.jpg"
  alt="Laure et Nicolas, accoudés à une balustrade en pierre, se regardent."
  width=800 height=1200
  category=article.category location=article.location
  title=article.heading
  url="/articles/mariage-laure-et-nicolas.html"
%}
```

- The `assign` line reads the story's category, place and title from its own front matter: only the URL changes from one card to the next.
- `image` is an upright photograph, cropped to 4:5 on the card; it can differ from the story's cover.
- `compact=true` shows only the photograph, the kicker and the title (the title is the link). Without it, the card can also show `standfirst` (or `body`) and a link labelled `label`; the homepage cards no longer pass them.
- On phones, the three cards become a strip that scrolls sideways, under the centred « Portfolio » label, with « Voir tous les reportages → » below it (`<p class="une-more">`, phones only; computers have « Tous les reportages → » beside the label).
- The month and year after « Portfolio » (computers and tablets) are automatic: those of the most recent story (`date`).

To feature a new story: it goes in the cover (photograph, caption, `more_url`), the story that was in the cover becomes the first card, and the last card drops off. Each card's URL, photograph and `alt` change together. Do the same in `en/index.html` with the English URL and `alt`. The Portfolio needs nothing: it lists every story on its own.

**The About excerpt and the services row** are plain HTML further down in `index.html`. The services row shows a wedding photograph and the price menu (`{% include price-menu.html home=true %}`): the wedding collections, then the sessions. Prices and the italic lines under each collection come from `_data/offres.yml`.

**Prices** live in one place, `_data/offres.yml` (French and English): the wedding collections (name, hours, price, the moments of the day each one covers) and the session price. Prestations, the homepage services row and their English versions read them from there. When a price changes, change it there and in `business.offers` of `_config.yml` (structured data), and in the meta descriptions of `prestations.html` and `en/services.html`.

### Articles

A story is an ordinary page with `layout: article` in `articles/`, not a Jekyll post. Every story opens as an album page: an opening photograph, the kicker (category · place · month and year), the title and the standfirst, then the chapters with photographs between them, and the two closing rules, links to the neighbouring stories and the contact invitation, all added by the layout.

**1. Create the files**

```sh
cp templates/article.html articles/mon-reportage.html
mkdir -p images/mon-reportage
```

Put the JPEG originals in `images/mon-reportage/`, then make their WebP versions from the root of the site:

```sh
sh scripts/vignettes.sh
```

It writes `-400`, `-800`, `-1600` and `-2400.webp` next to each JPEG (only the widths the original reaches), at quality 80 or more (never less), and skips those that already exist. Keep writing ordinary `<img src="/images/…/photo.jpg">` tags: `_plugins/images-webp.rb` adds the WebP `srcset` and the `sizes` at build time. The JPEG stays as the fallback, the sharing image and the full-size print in the photo viewer.

**2. Fill in the front matter**

| Field | Use |
| --- | --- |
| `publication_order` | A unique number, higher than every other story: the Portfolio and the end-of-story links follow it |
| `date` | `YYYY-MM-DD`, the day it goes online. Its month and year appear in the kicker, and after « Portfolio » on the homepage. Add `last_modified_at:` after a substantial change |
| `ref` | A short identifier shared with the English version |
| `title`, `heading`, `description`, `permalink` | Search title (`… \| Lucas Mathis Art`), visible title, meta description, URL (`/articles/mon-reportage.html`) |
| `category`, `location` | Kicker: « Mariage », « Strasbourg · Cathédrale Notre-Dame » (each part separated by « · » stays on one line) |
| `cover_image`, `cover_alt` | Portfolio photograph and default sharing image |
| `chapeau` | The standfirst: under the title at the top of the story, and under the story's title in the Portfolio |
| `opening_image`, `opening_alt`, `opening_width`, `opening_height` | The opening photograph. Landscape by default: across the whole column, the title and standfirst below it, side by side |
| `opening_portrait: true` | For an upright opening photograph: photograph on the left, text on the right, as on À propos |
| `og_title`, `og_description`, `og_image`, `og_image_alt` | Optional sharing overrides |

The template fills in the opening fields (landscape by default; uncomment `opening_portrait: true` for an upright photograph). Without `opening_image`, the story opens on its title alone, with no numbered chapters.

**3. Write the body**

Alternate text blocks and photo rows:

```html
<div class="article-text-bloc">
  <h2 class="section-title">Un lieu chargé d'histoire</h2>
  <p>…</p>
</div>

<div class="photo-row">
  <img src="{{ '/images/mon-reportage/photo-02.jpg' | relative_url }}" alt="…" width="1600" height="1067">
  <img src="{{ '/images/mon-reportage/photo-03.jpg' | relative_url }}" alt="…" width="1600" height="1067">
</div>
```

- **Chapters**: every `article-text-bloc` that starts with an `h2.section-title` is a chapter, numbered automatically in Roman numerals (I, II, III…) with its title centred. A block without a title continues the previous chapter. Add the class `article-practical` to a block of practical advice to keep it out of the numbering.
- **Text** stays in a centred column of 600 px.
- **Photo rows**: `photo-row` sets one, two or three photographs side by side at equal width (a diptych, a triptych); use photographs of the same orientation. `photo-row-vh` (upright then landscape) and `photo-row-hv` (landscape then upright) align the heights of a mixed pair. All rows stack on phones and keep the photographs' own proportions.
- **Text beside a photograph**: `<div class="article-photo-text-bloc"><div>…text…</div><img …></div>`, half and half on wide screens.
- The optional helper `{% include image.html src="…" alt="…" width=1600 height=1067 %}` writes the same `<img>`.

**4. Photo viewer**

Every photograph of the story opens in the viewer, in reading order, with nothing to declare. `data-viewer-src="…"` on an `<img>` opens another file at full size; `data-no-viewer` leaves a photograph out. Photographs inside a link keep their link.

**5. English version and homepage**

Translate the story into `en/articles/` (English file name, same `ref`, `date`, `publication_order` and opening fields). The story appears on the Portfolio on its own; to feature it on the homepage, see « Homepage ». Build, check at the three widths, then commit.

### Standard page

```yaml
---
layout: page
title: "Ma page | Lucas Mathis Art"
heading: "Ma page"
description: "…"
permalink: /ma-page.html
ref: ma-page
---
```

Write its body in HTML below the closing `---`, add its English twin in `en/` with the same `ref`, and an entry in both lists of `_data/navigation.yml` if it belongs in the menu. A new main page opens like Portfolio and Prestations (`.page-introduction`: label, H1, italic introduction). About and Contact use the `profile` layout with their own `main_class` (`_sass/_album.scss`, `_sass/_profile.scss`).

## English version

- English pages live in `en/` with English file names. The `defaults` of `_config.yml` give them `lang: en`; everything else is `lang: fr`.
- Each English page carries the same `ref` as its French version: the FR / EN switcher (`_includes/language-switch.html`), the `hreflang` links (`head.html`) and `sitemap.xml` use it (French is `x-default`).
- Interface text and the menu are keyed by language in `_data/translations.yml` and `_data/navigation.yml`: keep the same keys in both.
- Lists of stories (homepage date, Portfolio, end-of-story links) only show pages of the current language.
- The English legal notice is a translation for information; the French page is the reference.

## Styling system

`assets/css/styles.scss` only sets the order of the modules; Jekyll compiles it (no npm). Do not create a `styles.css` beside it.

| Source | Responsibility |
| --- | --- |
| `assets/css/fonts.css` | Local fonts: EB Garamond, Cormorant Garamond, Source Sans 3 |
| `_sass/_tokens.scss` | Colours, fonts, spacing scale, grid gutter, content and reading widths, type sizes on phones |
| `_sass/_breakpoints.scss` | Responsive mixins: `mobile` (≤ 800 px), `above-mobile`, `tablet-only` (801–1400 px), `tablet-and-below`, `desktop` (> 1400 px), `nav-hamburger` (≤ 1200 px) |
| `_sass/_base.scss` | Document, paper, typography, links, kickers, page introductions |
| `_sass/_header.scss`, `_sass/_masthead.scss` | Header layout; fixed header and its rule |
| `_sass/_navigation.scss`, `_sass/_mobile-menu.scss` | Desktop links and language switcher; mobile menu |
| `_sass/_cover.scss` | Homepage cover and « Portfolio » cards |
| `_sass/_landing.scss` | Homepage About excerpt and services row |
| `_sass/_editorial.scss` | Story cards, article text and photo rows |
| `_sass/_album.scss` | Album pages: openings, chapters, photo plates (À propos and articles) |
| `_sass/_article-navigation.scss` | Previous and next stories |
| `_sass/_portfolio.scss` | Portfolio |
| `_sass/_services.scss` | Prestations (chapters, price menu, steps, FAQ; the old day timeline is unused since 10 Dec 2026) |
| `_sass/_profile.scss` | Contact |
| `_sass/_page-top.scss` | Page tops on phones, italic introductions |
| `_sass/_closing.scss` | Contact invitation and footer |
| `_sass/_linen.scss` | `linen.page($edge)`, the linen-bound page |
| `_sass/_photo-viewer.scss` | Photo viewer |
| `_sass/_type-mobile.scss`, `_sass/_title-fonts.scss` | Type scale on phones; which titles use which face |
| `_sass/_motion.scss` | Hover and animation details |

Conventions:

- Use the tokens (`var(--color-…)`, `--color-linen-ink` for secondary words, `var(--space-…)`, `--space-section`…, `var(--border-default)`), not raw values. Use the breakpoint mixins, not raw numbers; keep the 800 px limit aligned with `assets/js/photo-viewer.js` and the 1200 px limit with `NAV_HAMBURGER_QUERY` in `assets/js/script.js`.
- **Grid**: blocks set side by side take whole columns of a 12-column grid across the 1200 px column, with `--grid-gutter` between them (40 px, 24 px on tablets). Text columns never exceed `--reading-width` (600 px). The photo rows of the stories follow the photographs, not the grid.
- Linen is rare: reuse `linen.page($edge)` rather than copying it.
- Keep selectors flat, responsive overrides beside the component they change, focus rings, reduced-motion rules and the no-JavaScript fallbacks. JavaScript state classes (`has-mobile-menu`, `menu-open`, `is-closing`, `pointer-open`, `has-cover`, `is-at-cover`…) are contracts between the scripts and the styles.
- A new module goes in `assets/css/styles.scss` with `@use`.

## Search and sharing

`_includes/head.html` writes the canonical URL, description, Open Graph and Twitter cards from the front matter (sharing image: `og_image`, then `cover_image`, then the site default), and `_includes/schema.html` the structured data (business, person, `BlogPosting` for stories, breadcrumbs). `sitemap.xml` lists every page with a layout, except those marked `noindex`; `robots.txt` points to it. Keep one H1 per page and a unique `description`.
