# Restaurant Page

A Persian restaurant website built as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page)'s JavaScript path — a single-page app with Home, Menu, and About views, no framework, no page reloads.

**Live:** https://alfamin.github.io/restaurant-page/

## What it does

- Nav bar switches between three views (Home / Menu / About) by swapping the contents of a single container — no routing library, just `innerHTML` resets and DOM creation.
- Menu items are stored as plain JS objects and rendered into cards dynamically, so adding a dish is a one-line `addItem(...)` call, not hand-written HTML.
- Active nav button is tracked and highlighted via `classList`, kept in sync with whichever view is currently showing.

## Running it locally

```
npm install
npx webpack serve --open   # dev server with live reload
```

or build a static production bundle:

```
npx webpack --mode production
```

Output goes to `dist/`.

## A tradeoff

Menu items show the dish photo as a small square icon next to the text, not as a full-bleed card background. A full-bleed image (photo behind the text, gradient overlay for readability) looks flashier, but needs the text color/contrast to be re-checked against every photo, and busy photos can still swallow the description text in spots. The icon layout gives up some visual flair for text that's readable regardless of what's in the photo — the safer choice for four different dish photos with very different color balance.

## Stack

Vanilla JS, CSS, Webpack (bundling + asset hashing). Deployed via `git subtree push` from a monorepo subfolder to this repo's `main` (source) and `gh-pages` (built output, served by GitHub Pages) branches.
