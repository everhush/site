---
title: "Harbur: Production-Grade Collaboration and CI/CD"
description: "Extend snapshot-based code collaboration with user-owned storage, stateless architecture, hosted or self-hosted CI/CD integration, workflow logs, artifacts and releases."
updated: 2026-11-29
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

> **Important: Read all rules first.** Before contacting mentors, beginning an MVP or preparing a proposal, read every message in the [official rules channel](https://discord.com/channels/1576086775686893618/1576086775686893620) and follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Description

[Harbur](https://github.com/everhush/harbur) is a snapshot-based code collaboration platform that avoids Git's branch/rebase workflow. Build a separate FOSS implementation based on Harbur that retains its simple collaboration model, stateless application and user-controlled storage while extending its collaboration and CI/CD capabilities.

## Expected outcomes and deliverables

- Provide documented general-purpose APIs for the same authorized operations as the UI: identity/workspaces, repositories and immutable snapshots, file transfer, issues/discussions, PR diff/review/merge, team settings, CI/CD, artifacts, deployments and releases. Preserve the snapshot-based current-base diff and merge model. Use scoped auth, permissions, auditable sensitive changes and meaningful errors.
- Integrate existing CI/CD systems through supported APIs and dispatch contracts from Harbur's side. Evaluate self-hosted runners such as Forgejo Runner or Gitea Runner and hosted services such as Buddy or Buildkite with suitable free-tier or open-source eligibility. Verify actual integration compatibility, execution quotas and costs. Implement at least one working integration without modifying runner software, adding a resident CI engine to the stateless app, or assuming arbitrary systems understand Harbur events. Prefer an instance-wide connection and outbound-only runner connectivity where supported.
- Deploy a working Vercel-hosted instance and demonstrate real Harbur-triggered workflows with an existing CI/CD service or runner, successful and failing execution, authenticated job status/log callbacks, downloadable artifacts and workflow/manual release publishing. Preserve familiar `.github/workflows/`/GitHub Actions conventions where supported; demonstrate snapshot-to-artifact/release delivery and CI provider or runner unavailability recovery.
- Explore cloud/serverless build, preview and deployment providers and authorized ChatGPT/Claude integrations through general-purpose APIs, supported connectors/plugins or remote MCP where appropriate. Validate real read/write operations and provider feasibility; do not claim platform approval or native support without evidence. Preserve scope and confirmation for sensitive actions.
- Keep Google Drive as the accessible default storage; evaluate adapters for S3-compatible and self-hosted storage while keeping the app stateless and data user-controlled. Improve organizations/teams, roles, permissions, activity, onboarding, search, reviews, notifications, accessibility, navigation and performance based on real user needs.
- Consider database-free authentication simplification (e.g. Better Auth) only if it can fully replace all existing Google OAuth paths, including sign-in, sessions, owner/backup Drive consent, scopes and refresh handling. Otherwise keep the working auth implementation. Avoid hard-coded configuration and unnecessary compatibility layers.
- Deliver reproducible API and behavioral Playwright tests, dedicated Google/Drive test environment checks, authorization/failure/recovery tests, operational and integration documentation and a real showcase video showing CI/CD connection, success/failure and artifact download. Report costs, tested compatibility and limitations.
- **Demonstration and user tutorials:** Publish user-facing tutorial videos showing how to configure Harbur, connect the supported CI/CD service or runner, trigger a workflow from a snapshot, inspect logs/failures and retrieve an artifact or release. The existing real showcase may also serve as a tutorial if it explains reproducible usage. Link the videos in the project documentation and explain actual supported behavior, setup and limitations without exposing credentials or private data.

## Willing to learn the following tech stack

TypeScript, TanStack Start, Vite, Google Drive, Playwright.


## Scope and constraints

Preserve the stateless client-driven architecture and user-owned storage. A separate FOSS implementation and submission repository require confirmation. Do not recreate Git, modify runners, add a resident CI engine or claim unverified integration approval. Hosted and self-hosted CI/CD are both acceptable. No paid service is required for evaluation.

## Mentors

Rituraj ([@imxade](https://github.com/imxade)). Contact mentors only in the designated official Discord channels.


## Pre-evaluation

Contact mentors in the [official Discord server](https://discord.gg/5HkAwUjNR) and use the [GSoC 2027 evaluation post](https://discord.com/channels/1576086775686893618/1576595629273251901). Follow the [MVP submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235) and [proposal requirements](https://discord.com/channels/1576086775686893618/1576086775686893620/1576211760606617771).

**Required MVP submission:** Before the evaluation period begins, build a working MVP demonstrating the proposed work within this idea's scope; it need not be a finished production product. Submit its source and reproduction instructions by pull request to the designated project repository's `prototype-submission` branch, under `MVP/<GitHub username>/`. Include a working demonstration video link in the MVP README and proposal, and the final demo video in the final proposal. For deployable projects include a live demo URL and safe testing instructions, or agree on a suitable alternative with mentors. Follow the [MVP and video submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235). Complete as much of the agreed scope as feasible; do not reserve finished work for GSoC.

**Demonstration video:** Deploy the working MVP on Vercel. Record a short showcase of the actual CI/CD service or runner and how it connects to Harbur, snapshot-triggered workflow execution, successful and failing runs with statuses/logs, a downloadable artifact, and the authenticated callback or release operation. Include other completed functionality where practical. Protect credentials and personal information. Share short progress videos in the project forum where useful.

Confirm the designated submission repository/branch and any additional project-specific assessment with mentors before submitting; do not submit to an unconfirmed upstream repository.
