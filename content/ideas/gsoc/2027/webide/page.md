---
title: "WebIDE: Real Linux development in your browser"
description: "Improve an open source browser IDE with configurable Linux environments, faster genuine startup, reliable application previews and reproducible real-browser testing."
updated: 2026-12-19
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Description

[WebIDE](https://github.com/everhush/WebIDE) combines Code-OSS with TryNix and QEMU compiled to WebAssembly to run real Linux development environments locally in a browser. Its reusable TypeScript SDK supports embedding a workspace in other tools, and host-selected Nix artifacts define packages, toolchains and workspace inputs. The [existing showcase](https://webide-linux.vercel.app) demonstrates Python, guest file editing, shell commands and HTTP previews. Advance this foundation toward broader Linux compatibility and more responsive development workflows.

## Expected outcomes and deliverables

Possible directions include:
- Improve [cold startup](https://github.com/everhush/WebIDE/issues/2), [warm startup and recovery](https://github.com/everhush/WebIDE/issues/3), measuring real guest execution.
- Expand [configurable Linux environments and toolchain compatibility](https://github.com/everhush/WebIDE/issues/7), including application development workflows and previews.
- Advance [controlled guest networking](https://github.com/everhush/WebIDE/issues/11), [real-browser conformance](https://github.com/everhush/WebIDE/issues/12) and [reproducible releases](https://github.com/everhush/WebIDE/issues/13).
- Explore [desktop and mobile feasibility](https://github.com/everhush/WebIDE/issues/14) using the same workspace protocol.
- Publish reproducible configurations, evidence, deployed demonstrations and user tutorials.

See the [implementation issues](https://github.com/everhush/WebIDE/issues) for technical boundaries and acceptance criteria.

## Willing to work with the following tech stack

TypeScript, Code-OSS, WebAssembly, QEMU, TryNix, Nix and Playwright.

## Mentors

| Discord server name | GitHub ID |
| --- | --- |
| TODO | TODO |

Contact mentors in the designated official Discord channels.

## Pre-evaluation

Choose any meaningful working prototype within the WebIDE project scope. Complete as much meaningful work as feasible. If selected, agree on eligible remaining work within the approved program scope and hours. Early completion does not guarantee selection. Follow the [repository contribution and evidence requirements](https://github.com/everhush/WebIDE/blob/master/CONTRIBUTING.md), [official rules](https://discord.com/channels/1576086775686893618/1576086775686893620) and [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784). Join the [official Discord server](https://discord.gg/5HkAwUjNR) for project discussion.

Submit source, exact environment configuration, reproducible setup and tests, a video demonstrating the entire working prototype and a live deployed URL for independent testing. The deployment must be your submitted build, not the existing showcase. Show real environment boot, commands, the chosen issue outcomes and genuine errors for invalid configuration. Clearly identify any demo data and do not use it as a fallback. Keep the deployed build tied to the submitted revision and provide safe test access. Each implementation PR needs its issue-required showcase or before/after video. Use eligible free resources and discuss accessible alternatives if needed.

**Prototype submission destination:** [WebIDE prototype directory](https://github.com/everhush/WebIDE/tree/prototype-gsoc-2027/PROTOTYPE). Submit one consolidated PR beginning with `[PROTOTYPE]`, within your own username directory.
