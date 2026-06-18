# Hugo + nebari-design: components inline in markdown (POC)

A minimal proof of concept testing **one question**: can a docs author use real
[nebari-design](https://github.com/nebari-dev/nebari-design) React components
**inline inside a markdown page** when the site is built with Hugo?

**Answer: yes**, via a shortcode that mounts a React island. This repo is the
working proof. It complements [Amit's demo](https://github.com/aktech/hugo-react-nebari-demo),
which renders the same components as a *full-page* React app; this one renders
them *inline among markdown prose*.

## Live demo

https://khuyentran1401.github.io/hugo-nebari-island-poc/

## What an author writes

Plain markdown with a shortcode (see [`content/_index.md`](content/_index.md)):

```md
To begin, click {{< nebari component="button" variant="default" label="Get started" >}} on the landing page.

This pack is currently {{< nebari component="badge" variant="outline" label="Beta" >}} so expect rough edges.
```

## How it works

- [`layouts/shortcodes/nebari.html`](layouts/shortcodes/nebari.html): the shortcode we maintain. Emits an empty mount point with the props as data attributes.
- [`assets/js/islands.tsx`](assets/js/islands.tsx): the hydration script we maintain. Finds every mount point and renders the matching component.
- [`assets/js/nebari/`](assets/js/nebari): the real nebari-design component source (button, badge, spinner), vendored from the registry.
- [`layouts/_default/baseof.html`](layouts/_default/baseof.html): bundles the TSX with Hugo's built-in esbuild (`js.Build`) and compiles Tailwind v4 with Hugo's `css.TailwindCSS`.

## Tradeoffs this POC demonstrates

1. **We maintain a custom layer.** The shortcode + hydration script above are ours to own and keep working as the component set grows.
2. **Authoring is limited to simple props.** A shortcode attribute can pass `variant` and a text `label`, but cannot nest children (e.g. an icon inside a button). Anything composed pushes the author into writing React.
3. **Client-only render, no SSR.** View source on the live page: the button text is absent, only an empty `<span data-nebari="button">` ships. React fills it in the browser, which affects first paint, no-JS, and SEO.
4. **Node + Tailwind are still required** (see [`package.json`](package.json)), so Hugo's "single binary, no Node" advantage mostly goes away.

## Run locally

```bash
npm install
hugo server   # live preview at the printed localhost URL
```

Requires Hugo extended (for esbuild + `css.TailwindCSS`) and Node.
