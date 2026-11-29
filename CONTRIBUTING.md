# Contributing posts

Read the [official rules channel](https://discord.com/channels/1576086775686893618/1576086775686893620) and coordinate with mentors in the designated channels.

For contributor blogs and final reports, fork the repository and open a pull request against main. Put each post in:

`content/posts/<program>/<year>/<project>/<username>/<post-slug>/page.md`

Use descriptive slugs and your own GitHub username. A typical front matter block is:

~~~yaml
---
title: "Descriptive post title"
description: "Complete, concise summary of the actual article."
date: YYYY-MM-DD
updated: YYYY-MM-DD
draft: true
---
~~~

An optional image field may refer to an authorized local image or supported image URL. Use meaningful image alternative text in the article, semantic headings, descriptive links and reproducible technical evidence. Use ISO dates. Keep draft true until ready for approved publication. Do not commit placeholder posts, credentials, personal data, unlicensed assets or private specifications.

Before review, run npm ci, npm run typecheck and npm run build. Start the production build and run npm run test:smoke. Review the post on desktop and mobile. Check title, description, canonical URL, Open Graph fields, internal anchors, sitemap and RSS. Only published dated posts enter RSS. Drafts stay out of listings, detail pages and sitemap.

Reviewers check technical accuracy, reproduction, licensing, consent, sensitive data and accessibility. Include code/PR links, validated results, known limitations and relevant prior posts in final reports. Final blog links do not replace official program work-product submissions.
