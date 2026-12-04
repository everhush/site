---
title: "Nix Ship: Agentic Self-hosting and Application Management Platform"
description: "Extend an agentic self-hosting and application management platform for Nix workloads, including Android, with intuitive workflows and better natural-language interaction with smaller models."
updated: 2026-12-04
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

**Difficulty:** Advanced. TypeScript, Linux and deployment experience are useful.

**Program status:** Prospective GSoC 2027 idea, subject to organization acceptance and official program rules. Application prototypes demonstrate ability and do not replace work during the approved coding period.

**Difficulty:** Advanced.

**Preferred skills:** Linux, application deployment and web development fundamentals. Familiarity with Nix or language-model integration is helpful.

**Program status:** Prospective GSoC 2027 idea, subject to official acceptance and eligibility. Application prototypes are evidence of ability, not official GSoC evaluation work. Agree on a feasible remaining coding scope and prioritized deliverables with mentors within the approved project size. The broader outcomes describe the project vision.

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** Follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Vision

Help people deploy and manage applications on their own devices, including Android, through a friendly dashboard and an approval-based assistant.

## Description

[Nix Ship](https://github.com/everhush/nixship) is an agentic self-hosting and application management platform for trusted Nix flake applications on Nix-capable devices, including Android. It already deploys real GitHub and Harbur workloads, supervises processes, health-checks releases, supports zero-downtime promotion, streams logs, manages LAN/Cloudflare routes and stores encrypted secrets. Its natural-language assistant discovers typed capabilities, reads live state and proposes approval-gated plans for applications, deployments, sources, domains, settings and AI providers. Deterministic code executes approved operations. The platform covers the full application lifecycle, not only deployment.

[Nix Ship Android](https://github.com/everhush/nixship-android) packages the existing control plane and Nix-on-Droid into a self-contained ARM64 Android application. It runs the control plane locally in a foreground service and provides its management interface through an embedded WebView, without a separate hosted server. Improvements to the shared platform must account for this mobile deployment and management environment.

## Expected outcomes and deliverables

Agree on feasible milestones with mentors within the stated project hours. The broader vision guides the work. Follow the applicable assessment and discuss scope changes with mentors.

- **Capability comparison:** Compare Vercel, Fly.io and other serverless/deployment platforms against existing Nix Ship capabilities (repository imports, build/release lifecycle, previews, domains, logs, rollback, recovery and resource controls). Document concrete gaps and implement a justified subset suitable for self-hosted Nix workloads; do not recreate already-working deployment features.
- **Intuitive workflows:** Improve source import, flake/output discovery, environment setup, release promotion, domain routing, diagnostics and recovery. Compare before/after task completion, clarity, errors and accessibility across desktop and mobile.
- **Small-model natural language:** Improve role-scoped capability discovery, concise schemas, relevant live state, resource resolution and clarification for smaller models. Reduce prompt overhead and brittle hard-coded instructions; evaluate capability selection and generalization on previously unseen natural-language requests rather than keyword scripts.
- **Agentic control plane:** Extend useful read and action capabilities and test multistep plans for deployment, configuration and troubleshooting; preserve strict typed proposals, immutable approval hashes, authorization, reauthentication, secret references and deterministic execution outside the model.
- **Model evaluation:** Compare smaller local/OpenAI-compatible models on representative tasks; measure valid-plan and task success, clarification quality, latency, memory, failure and compatibility. Retain answer-only behavior for nonconforming models; do not weaken approval or safety checks to improve scores.
- **Nix Ship Android and mobile inference:** Preserve the existing self-contained Android distribution and qualify the improved shared control plane on real ARM64 Android hardware. Explore quantized on-device models, memory, latency and battery, integrate a feasible local inference path and demonstrate actual phone-side execution where supported.
- **Regression and showcase:** Extend existing deployment, recovery, security and browser tests for changed capabilities. Publish reproducible platform/model comparisons, measured UX improvements and a real demonstration.
- **Demonstration and user tutorials:** Publish demonstration and user tutorial videos for deploying a supported Nix flake workload, configuring domains and releases, and using the natural-language agent for approved deployment and troubleshooting operations. Include installation and use of Nix Ship Android on a compatible device. Explain setup, model requirements and actual plan/approval/execution outcomes. Link the videos in the project documentation and explain actual supported behavior, setup and limitations without exposing credentials or private data.

## Willing to learn the following tech stack

Nix, TypeScript, Next.js, SQLite, AI SDK, Playwright.


## Scope and constraints

Use trusted flakes. Retain role-scoped capabilities, immutable plan approval, reauthentication, secret isolation and deterministic execution; models must not gain direct mutation authority. Do not promise unsupported device or model capabilities.

## Mentors

Rituraj ([@imxade](https://github.com/imxade)). Contact mentors only in the designated official Discord channels.


## Pre-evaluation

Join the [official Discord server](https://discord.gg/5HkAwUjNR) and open the project's forum. Read the [pinned project evaluation post](https://discord.com/channels/1576086775686893618/1576680686453268640) for the complete assessment and submission instructions. Use the project's discussion post for questions and submissions; follow the [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784).

**Prototype submission destination:** [nixship prototype directory](https://github.com/everhush/nixship/tree/prototype-gsoc-2027/PROTOTYPE) and [nixship-android prototype directory](https://github.com/everhush/nixship-android/tree/prototype-gsoc-2027/PROTOTYPE). Use the Android repository for Android-specific work and link coordinated submissions. Submit one consolidated prototype covering the project scope; start its PR title with `[PROTOTYPE]`.
