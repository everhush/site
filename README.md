# Organization site

Organization website baseline. Run `npm ci`, `npm run dev`, `npm run typecheck`, and `npm run build`. The site retains the reusable Next.js, DaisyUI, Markdown, RSS and service-worker foundation. The homepage follows the original portfolio section order: organization hero, recent posts (hidden when empty), featured projects, ideas. Two sample projects and two sample ideas are visibly marked as placeholders; no posts are published. Nightglyph is the organization mark. The broader homepage, ideas and GSoC work is tracked in the organization planning repository.

Modified on 2026-11-27. Source is available under the existing GNU AGPL license; see LICENSE for terms and copyright notice. Configure SITE_URL for a canonical RSS origin when not using Vercel.

## Content

- Projects: edit the `projects` array in `config.tsx`; set `featured` for homepage cards and remove `placeholder` when ready. Do not invent repository URLs.
- Posts: add `content/posts/<slug>/page.md` with Markdown front matter. Published posts appear automatically on the posts page and up to two on the homepage after rebuild/deploy. Draft posts remain hidden.
- Ideas: add `content/ideas/<program>/<year>/<slug>/page.md` with title, description, optional draft and placeholder flags. Program/year/detail pages are discovered from folders; no manual route registration needed. Example: `/ideas/gsoc/2027/agent-platform`.

The display name is defined once in `config.tsx`. Social URLs are configured in the same file; unset mail, X and Discord entries are hidden, and active buttons center automatically. The web manifest is generated from config. Website source remains accessible from /projects.

Production smoke checks: after `npm run build` and `npm start`, run `npm run test:smoke` in another terminal. The checks exercise the home, content routes, idea hierarchy, RSS, manifest, logo and invalid idea paths. Use `TEST_ORIGIN` for a different local origin.

CI also runs isolated Playwright Chromium checks at desktop and mobile sizes, verifies theme persistence and navigation, and runs automated axe WCAG A/AA checks. Visual screenshots and accessibility results are available in the `site-visual-checks` workflow artifact. Browser test tools are isolated from production dependencies. Automated checks do not establish complete WCAG compliance.

The hero's decorative SVG accent uses a native scroll timeline over the first 320 CSS pixels of document scrolling. It remains stationary without scrolling, reverses on upward scrolling, and is static with reduced motion or unsupported browsers. Browser checks cover these behaviors at desktop and mobile viewport widths.
