# lukejyk.github.io

Personal academic website of Yankai (Luke) Jiang: https://lukejyk.github.io/

## How it works

The site is plain static HTML that GitHub Pages serves straight from `master`. There is no build step. It was first generated from the [al-folio](https://github.com/alshedivat/al-folio) Jekyll theme, and the pages are now edited by hand.

| File | Page |
|---|---|
| `index.html` | Home: bio, news, selected publications |
| `publications.html` | Full publication list |
| `experience.html` | Education, talks, services, awards, teaching |
| `misc.html` | Personal notes and autograph gallery |
| `404.html` | Not-found page (redirects home) |

Each page has its own copy of the `<head>`, nav bar and footer. A change to any of these has to be made in every page.

- Styles: `assets/css/main.css`. After editing it, bump the `?v=` number in each page's stylesheet link so browsers fetch the new file.
- Script: `assets/js/common.js` opens and closes the nav menu on small screens and runs the light/dark toggle. A short inline script at the top of each page's `<head>` picks the starting theme (the visitor's saved choice, otherwise their system setting) so the page does not flash. The site loads no other JavaScript besides the visitor map on the home page. After editing `common.js`, bump the `?v=` number in each page's script tag.
- Colors: light and dark palettes are the CSS variables at the top of `main.css` (`:root` and `html[data-theme=dark]`). Use those variables instead of fixed colors so both themes stay readable.
- Icons: inline SVGs from Font Awesome Free 5.15.4 (icons CC BY 4.0). To add one, copy the `<path>` from `https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@5.15.4/svgs/<solid|regular|brands>/<name>.svg` into `<svg class="icon icon-<name>" viewBox="…" aria-hidden="true" focusable="false">`, and add an `.icon-<name>` width (viewBox width ÷ 512, in em) to `main.css`.
- Images: `assets/img/`, saved as WebP. Keep images at roughly twice their display size: publication thumbnails 600 px wide, autograph photos 700 px tall. Convert with `cwebp` (`brew install webp`):
  - figures, diagrams and logos: `cwebp -near_lossless 60 -z 9 in.png -o out.webp`
  - photos: `cwebp -q 85 -m 6 in.jpg -o out.webp`
  - `prof_pic.jpg` stays as JPEG too, because link previews (Open Graph, Twitter, schema.org) point at it.
- Slides and papers: `assets/pdf/`.
- When adding or removing a page, also update `sitemap.xml`.

## Adding a paper

Copy an existing `pub-row` block in `publications.html` (and in `index.html` if it is a selected publication), then update:

- the venue badge (`<span class="venue-badge">SC'26</span>`) before the title;
- the links row, keeping the `bib` button last;
- the `<pre class="bibtex" hidden>` entry right after the links row. Take it from the publisher's record (for example `https://api.crossref.org/works/<DOI>`), and escape `&` as `&amp;` and `<` as `&lt;`.

## Checks

Every pull request and every push to `master` runs `.github/workflows/check-site.yml`:

- `scripts/check-site.py` fails if a link or image on this site points at a missing file, if the nav bar differs between pages, if pages load `main.css` or `common.js` with different `?v=` versions, or if `sitemap.xml` is out of date.
- [html-validate](https://html-validate.org/) checks the markup, with the rules in `.htmlvalidate.json`.

Run them locally before pushing:

```sh
python3 scripts/check-site.py
npx html-validate *.html
```

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Notes (original)

new 介于之前建站的源码没有保存，这次相比之前记录一下建站过程（修改模板的过程）。

主要分为两部分，其一是个人偏学术的个人主页，其二则是个人的随笔博客以及一些音乐电影书籍的感悟，给科研学习生活增加一些调味剂。

个人博客主要基于Hugo框架进行搭建，采用MemE主题，并借鉴网上使用MemE主题的诸位大佬进行自适应魔改。
