---
title: "WebIDE: Real Linux development in your browser"
description: "Improve an open source browser IDE with configurable Linux environments, faster genuine startup, reliable application previews and reproducible real-browser testing."
updated: 2026-12-04
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

**Difficulty:** Advanced. Experience with TypeScript and Linux command-line workflows is helpful. Familiarity with Nix, WebAssembly or browser testing is preferred, not a requirement to know every technology in advance.

**Program status:** Prospective GSoC 2027 idea, subject to organization acceptance and official program rules. Application prototypes are evidence of ability, not official evaluation work. Agree on a meaningful, feasible remaining coding scope with mentors.

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** Follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Vision

Make real Linux development accessible from a browser, without a remote development machine or desktop installation. A learner should be able to open a configured workspace, edit code, run real Linux programs and preview a web application. Developers should also be able to embed the same environment in their own tools.

## Description

[WebIDE](https://github.com/everhush/WebIDE) combines Code-OSS, the open source foundation of Visual Studio Code, with TryNix and QEMU compiled to WebAssembly. It runs a real x86-64 Linux guest locally in the browser. The existing [showcase](https://webide-linux.vercel.app) demonstrates Python, guest file editing, shell commands and HTTP previews. The reusable TypeScript SDK already provides a workspace interface. Broader toolchain compatibility, faster startup and reliable environment switching remain engineering goals.

Rather than hardcode a list of languages, the IDE should boot from a host-selected Nix environment artifact. Package selection, versions, dependencies, environment variables and workspace inputs come from that configuration. A new compatible environment should not need a change to the IDE or SDK.

## Expected outcomes and deliverables

Choose a coherent set of milestones with mentors within 350 hours. The following issue groups describe possible directions, not a requirement to implement every one.

- **Faster startup and recovery:** Measure real cold boot, warm startup, reload and memory use. Explore integrity-checked caches, prehydrated closures and compatible snapshots. Target faster time to the first successful guest command, with under ten seconds as an experimental goal. Compare equivalent devices, browsers, network conditions and workloads. See [#2](https://github.com/everhush/WebIDE/issues/2) and [#3](https://github.com/everhush/WebIDE/issues/3).
- **Configurable Linux environments:** Load independently built, pinned Nix artifacts through the unchanged SDK and workbench. Test real Linux tools, environment switching, missing packages, malformed manifests and reset isolation. Investigate Node.js, Bun, Next.js, TanStack Start or other useful workloads without runtime-specific core code. Demonstrate actual development servers, file changes and previews where applicable. See [#4](https://github.com/everhush/WebIDE/issues/4), [#5](https://github.com/everhush/WebIDE/issues/5) and [#7](https://github.com/everhush/WebIDE/issues/7).
- **Safe networking, validation and releases:** Where relevant, implement opt-in controlled guest egress, reproducible artifact distribution and real-browser conformance. Preserve offline defaults, trusted signatures, isolation and actionable errors. See [#11](https://github.com/everhush/WebIDE/issues/11), [#12](https://github.com/everhush/WebIDE/issues/12) and [#13](https://github.com/everhush/WebIDE/issues/13).
- **Additional platforms:** Assess desktop and mobile feasibility with the same workspace protocol, using real execution and honest device constraints. See [#14](https://github.com/everhush/WebIDE/issues/14).
- **Evidence and documentation:** Publish reproducible configurations, exact versions, test reports, real-browser recordings and user tutorials for the agreed deliverables. Document unsupported cases and trade-offs.

## Willing to learn the following tech stack

TypeScript, Code-OSS, WebAssembly, QEMU, TryNix, Nix and Playwright.

## Scope and constraints

Reuse the existing SDK, editor and Linux runtime. Keep engine and editor assets separate from configured environment artifacts. Do not hardcode workload assets, introduce hidden fallback environments or use dummy output, fake readiness or fabricated tests to boost results. Isolated, clearly labeled demo and test fixtures are allowed. Legitimate verified caches and snapshots are allowed when selected by configuration and reported honestly. Missing or incompatible environments must produce actionable errors.

## Mentors

Rituraj ([@imxade](https://github.com/imxade)), prospective mentor. Contact mentors in the designated official Discord channels.

## Pre-evaluation

Choose any meaningful working prototype within the WebIDE vision and issues. You do not need to complete every issue before applying. Complete as much meaningful work as feasible. If selected, agree on eligible remaining work within the approved program scope and hours. Early completion does not guarantee selection. Follow the [repository contribution and evidence requirements](https://github.com/everhush/WebIDE/blob/master/CONTRIBUTING.md), [official rules](https://discord.com/channels/1576086775686893618/1576086775686893620) and [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784). Join the [official Discord server](https://discord.gg/5HkAwUjNR) for project discussion.

Submit source, exact environment configuration, reproducible setup and tests, a video demonstrating the entire working prototype and a live deployed URL for independent testing. The deployment must be your submitted build, not the existing showcase. Show real environment boot, commands, the chosen issue outcomes and genuine errors for invalid configuration. Clearly identify any demo data and do not use it as a fallback. Keep the deployed build tied to the submitted revision and provide safe test access. Each implementation PR needs its issue-required showcase or before/after video. Use eligible free resources and discuss accessible alternatives if needed.

**Prototype submission destination:** [WebIDE prototype directory](https://github.com/everhush/WebIDE/tree/prototype-gsoc-2027/PROTOTYPE). Submit one consolidated PR beginning with `[PROTOTYPE]`, within your own username directory.
