# Restaurant Page

A Persian restaurant website built as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-restaurant-page)'s JavaScript path — a single-page app with Home, Menu, and About views, no framework, no page reloads.

**Live:** https://alfamin.github.io/restaurant-page/

## What it does

- Nav bar switches between three views (Home / Menu / About) by swapping the contents of a single container — no routing library, just `innerHTML` resets and DOM creation.
- Menu items are stored as plain JS objects and rendered into cards dynamically, so adding a dish is a one-line `addItem(...)` call, not hand-written HTML.
- Active nav button is tracked and highlighted via `classList`, kept in sync with whichever view is currently showing.
