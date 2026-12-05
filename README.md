# coopersizemore.dev

Personal portfolio. Plain HTML, CSS, and JS, deployed on Vercel from `main`.

- `index.html`: terminal view (the homepage)
- `classic.html`: regular scrolling site

## Editing content

All text lives in `content.js`. After editing it, run:

```sh
node scripts/build.mjs
```

That regenerates the marked `<!-- build:... -->` sections of `classic.html` and the
plain-text copy in `index.html`, which search engines and screen readers use. The terminal reads
`content.js` directly. Vercel runs the same build on every deploy.

## Local preview

```sh
python -m http.server 8000
```

Then open http://localhost:8000.

## Link preview image

`og.png` is rendered from `scripts/og.html`:

```sh
chrome --headless --hide-scrollbars --window-size=1200,630 --screenshot=og.png scripts/og.html
```
