# my-blogs

Personal software development notes built with Next.js App Router and Nextra’s blog theme.

## Local development

Use Node 24 and Yarn Classic.

```sh
yarn install --frozen-lockfile
yarn build
yarn dev
```

Pagefind indexes the rendered posts during `yarn build`. Rebuild and restart the dev server to refresh search results after editing posts. Use `yarn start` to serve the production build.

Run `yarn lint` and `yarn typecheck` to check the code.

## Writing

Create an MDX file in `src/content/posts/`. Its filename determines the URL and the Giscus discussion, so keep published filenames stable.

```mdx
---
title: A new post
date: 2027-01-01
author: sonht1109
description: A short summary for the archive and RSS feed.
tags:
  - javascript
---

## First section

Post content goes here.
```

The post archive, tag pages, `/feed.xml`, and `/sitemap.xml` are generated from the page map. Edit `src/content/_meta.ts` to change the navigation links.

Each post's title generates a 1200 × 630 social preview at `/og/<post-filename-without-extension>/image.png`. Other pages use `public/large-preview.png`.

## Deployment

Use `yarn build` for a Next.js server or Vercel. For Cloudflare Pages, use `yarn build:static` with `out` as the output directory. Both builds generate their own Pagefind index.
