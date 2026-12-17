# Everhush: Open source projects, ideas and community website

Discover Everhush's open source software, contributor resources, project ideas and community updates. This repository contains the website source and public content.

[Explore our repositories](https://github.com/everhush) · [Join the community](https://discord.gg/5HkAwUjNR) · [View prospective GSoC ideas](https://github.com/everhush/site/tree/main/content/ideas/gsoc/2027)

## Explore and contribute

Visit the project catalog to find software that interests you. The ideas section describes proposed contributor work and the posts section contains community updates and technical articles. GSoC 2027 ideas are prospective until official organization acceptance.

## Run the website locally

Run `npm ci`, `npm run dev`, `npm run typecheck`, and `npm run build`. The site retains the reusable Next.js, DaisyUI, Markdown, RSS and service-worker foundation. The homepage follows the original portfolio section order: organization hero, recent posts (hidden when empty), featured projects, ideas. The project catalog and selected idea pages use real project content. No sample entries are published. The approved Aeon gradient SVG is the organization mark. Its unchanged flat and monochrome source variants are retained under `branding/aeon/`. The primary mark is static, with the existing scroll-linked outer orbit. The broader homepage, ideas and GSoC work is tracked in the organization planning repository.

Source is available under the existing GNU AGPL license. See LICENSE for terms and copyright notice. Configure `SITE_URL` with the official HTTPS origin in deployment settings. The hosting environment can supply its production origin, and local development defaults to localhost. Keep public hosting-provider hostnames out of tracked sources. Canonical links, sitemap, Open Graph and RSS share this origin.

## Content

- Projects: edit the `projects` array in `config.tsx`. Set `featured` for homepage cards and remove `placeholder` when ready. Do not invent repository URLs.
- Posts: add `content/posts/<slug>/page.md` with Markdown front matter. See [contributor blog guidance](CONTRIBUTING.md). Published posts appear automatically on the posts page and up to two on the homepage after rebuild/deploy. Markdown is bundled into a server-side snapshot at build time, so serverless runtimes do not need a source filesystem. Restart the dev server after editing Markdown (or run `npm run content:generate`). Draft posts remain hidden.
- Ideas: add `content/ideas/<program>/<year>/<slug>/page.md` with title, description, optional draft and placeholder flags. Program/year/detail pages are discovered from folders. No manual route registration needed. Example: `/ideas/gsoc/2027/agent-platform`.

The display name is defined once in `config.tsx`. Social URLs are configured in the same file. Unset mail, X and Discord entries are hidden, and active buttons center automatically. The web manifest is generated from config. Website source remains accessible from /projects.

Production smoke checks: after `npm run build` and `npm start`, run `npm run test:smoke` in another terminal. The checks exercise the home, content routes, idea hierarchy, RSS, manifest, logo and invalid idea paths. Use `TEST_ORIGIN` for a different local origin.

CI also runs isolated Playwright Chromium checks at desktop and mobile sizes, verifies theme persistence and navigation, and runs automated axe WCAG A/AA checks. Visual screenshots and accessibility results are available in the `site-visual-checks` workflow artifact. Browser test tools are isolated from production dependencies. Automated checks do not establish complete WCAG compliance.

The hero's decorative SVG accent uses a native scroll timeline over the first 320 CSS pixels of document scrolling. It remains stationary without scrolling, reverses on upward scrolling, and is static with reduced motion or unsupported browsers. Browser checks cover these behaviors at desktop and mobile viewport widths.

## Shared content hierarchy

Posts and ideas use the same Markdown reader, metadata normalization, cards, article renderer, search and recursive folder disclosure. Single posts keep their URLs. A blog series can be created using `content/posts/<series>/<post>/page.md`. Nested folders and optional series landing articles are supported. Ideas keep `content/ideas/<program>/<year>/<idea>/page.md` and their existing URLs. Draft pages do not contribute to listings or activity. Use ISO `updated: YYYY-MM-DD` for edits and `date: YYYY-MM-DD` for publication. The most recent date or update among published descendants determines folder order. Undated folders use deterministic reverse natural label order (newer year first). Filesystem modification times are deliberately not used, because deployment checkouts reset them. Only the first branch at each level of the newest branch starts open. Other groups are initially closed. The homepage and Ideas page share the same hierarchy. No sample blog posts are published.
