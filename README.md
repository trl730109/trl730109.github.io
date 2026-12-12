# trl730109.github.io

Personal homepage of Zichen Tang. Built with Jekyll using a hand-written minimal layout (no themes, no `academicpages`).

## Running locally

Requires Ruby ≥ 3.0 (Jekyll 4.x). On macOS:

```sh
brew install ruby
export PATH="/opt/homebrew/opt/ruby/bin:$PATH"
bundle install
bundle exec jekyll serve --port 4080
```

Then open <http://127.0.0.1:4080/>.

## Editing content

- **Home / About** — `_pages/about.md` (bio paragraph, links).
- **News** — `_data/news.yml` (newest first; markdown supported in `content`).
- **Publications** — one Markdown file per paper under `_publications/`. Front-matter fields:
  - `title`, `authors` (use `**Zichen Tang**` to bold your own name),
    `year`, `date` (ISO), `venue`, `status`,
    `topic` (one of the topics listed in `_pages/publications.html`),
    `selected: true` to surface on the home page,
    optional `note` and `links: [{label, url}, …]`.
- **Teaching** — one Markdown file per role under `_teaching/`.
- **CV** — table entries on `_pages/cv.md`; the PDF lives at `files/CV_TANG_Zichen.pdf`.
- **Layout / styles** — `_layouts/`, `_includes/`, `_sass/`.

## Layout structure

```
_layouts/
  default.html   shell (head + main + footer)
  page.html      generic page with H1 title
  home.html      landing page with name banner / news / selected pubs
_includes/
  head.html      meta + stylesheet link
  footer.html    copyright and build date
  contact.html   portrait links
  publication-item.html
_sass/
  _tokens.scss   colors, type, layout sizes
  _reset.scss
  _base.scss     typography
  _header.scss   navigation and theme switch
  _home.scss
  _publications.scss
  _pages.scss
  _footer.scss
  _dark.scss     follows `prefers-color-scheme`
assets/css/style.scss   entry point
```

## Deployment

Pushing to `master` triggers the GitHub Pages workflow in `.github/workflows/`.
The default domain is set in `_config.yml`. Update it when moving to a custom domain.
For Google Search Console, uncomment `google_site_verification` and set the HTML tag's content value. Jekyll SEO Tag renders the verification meta tag. The sitemap is generated at `/sitemap.xml`.

The locally served Outfit variable font comes from Fontsource and is licensed under the SIL Open Font License in `assets/fonts/OFL.txt`.
