---
title: "Nix Ship: Agentic Self-hosting and Application Management Platform"
description: "An agentic self-hosting and application management platform for Nix flake workloads. Extend its operational capabilities, intuitive workflows and natural-language interaction with smaller models."
updated: 2026-11-29
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

> **Important: Read all rules first.** Before contacting mentors, beginning an MVP or preparing a proposal, read every message in the [official rules channel](https://discord.com/channels/1576086775686893618/1576086775686893620) and follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Description

[Nix Ship](https://github.com/everhush/nixship) is an agentic self-hosting and application management platform for trusted Nix flake applications on Nix-capable devices, including Android. It already deploys real GitHub and Harbur workloads, supervises processes, health-checks releases, supports zero-downtime promotion, streams logs, manages LAN/Cloudflare routes and stores encrypted secrets. Its natural-language assistant discovers typed capabilities, reads live state and proposes approval-gated plans for applications, deployments, sources, domains, settings and AI providers. Deterministic code executes approved operations. The platform covers the full application lifecycle, not only deployment.

[Nix Ship Android](https://github.com/everhush/nixship-android) packages the existing control plane and Nix-on-Droid into a self-contained ARM64 Android application. It runs the control plane locally in a foreground service and provides its management interface through an embedded WebView, without a separate hosted server. Improvements to the shared platform must account for this mobile deployment and management environment.

## Expected outcomes and deliverables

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

Contact mentors in the [official Discord server](https://discord.gg/5HkAwUjNR) for the project-specific pre-evaluation assessment or assigned task. Follow the [MVP submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235) and [proposal requirements](https://discord.com/channels/1576086775686893618/1576086775686893620/1576211760606617771).

**Required MVP submission:** Before the evaluation period begins, build a working MVP demonstrating the proposed work within this idea's scope; it need not be a finished production product. Submit its source and reproduction instructions by pull request to the designated project repository's `prototype-submission` branch, under `MVP/<GitHub username>/`. Include a working demonstration video link in the MVP README and proposal, and the final demo video in the final proposal. For deployable projects include a live demo URL and safe testing instructions, or agree on a suitable alternative with mentors. Follow the [MVP and video submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235). Complete as much of the agreed scope as feasible; do not reserve finished work for GSoC.

**Demonstration video:** Show a working prototype of the proposed Nix Ship improvements, including actual deployment or configuration interactions, natural-language capability discovery and smaller-model planning where implemented. Show approval and real execution outcomes, not simulated assistant success; include relevant comparative measurements. Protect credentials and personal information. Share short progress videos in the project forum where useful.

Confirm the designated submission repository/branch and any additional project-specific assessment with mentors before submitting; do not submit to an unconfirmed upstream repository.
