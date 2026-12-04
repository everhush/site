---
title: "Harbur: Production-Grade Collaboration and CI/CD"
description: "Extend snapshot-based code collaboration with user-owned storage, stateless architecture, hosted or self-hosted CI/CD integration, workflow logs, artifacts and releases."
updated: 2026-12-04
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

**Difficulty:** Advanced. Web development, TypeScript and integration testing experience are useful.

**Program status:** Prospective GSoC 2027 idea, subject to organization acceptance and official program rules. Application prototypes demonstrate ability and do not replace work during the approved coding period.

**Difficulty:** Advanced.

**Preferred skills:** Web application development, HTTP APIs and version control or CI/CD fundamentals. Experience with storage integrations is helpful.

**Program status:** Prospective GSoC 2027 idea, subject to official acceptance and eligibility. Application prototypes are evidence of ability, not official GSoC evaluation work. Agree on a feasible remaining coding scope and prioritized deliverables with mentors within the approved project size. The broader outcomes describe the project vision.

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** Follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Vision

Make code and project collaboration accessible to people who prefer downloading, editing and uploading files rather than using complex Git workflows.

## Description

[Harbur](https://github.com/everhush/harbur) is a snapshot-based code collaboration platform that avoids Git's branch/rebase workflow. Build a separate FOSS implementation based on Harbur that retains its simple collaboration model, stateless application and user-controlled storage while extending its collaboration and CI/CD capabilities.

## Expected outcomes and deliverables

Agree on feasible milestones with mentors within the stated project hours. The broader vision guides the work. Follow the applicable assessment and discuss scope changes with mentors.

- Provide documented general-purpose APIs for the same authorized operations as the UI: identity/workspaces, repositories and immutable snapshots, file transfer, issues/discussions, PR diff/review/merge, team settings, CI/CD, artifacts, deployments and releases. Preserve the snapshot-based current-base diff and merge model. Use scoped auth, permissions, auditable sensitive changes and meaningful errors.
- Integrate existing CI/CD systems through supported APIs and dispatch contracts from Harbur's side. Evaluate self-hosted runners such as Forgejo Runner or Gitea Runner and hosted services such as Buddy or Buildkite with suitable free-tier or open-source eligibility. Verify actual integration compatibility, execution quotas and costs. Implement at least one working integration without modifying runner software, adding a resident CI engine to the stateless app, or assuming arbitrary systems understand Harbur events. Prefer an instance-wide connection and outbound-only runner connectivity where supported.
- Deploy a working Vercel-hosted instance and demonstrate real Harbur-triggered workflows with an existing CI/CD service or runner, successful and failing execution, authenticated job status/log callbacks, downloadable artifacts and workflow/manual release publishing. Preserve familiar `.github/workflows/`/GitHub Actions conventions where supported; demonstrate snapshot-to-artifact/release delivery and CI provider or runner unavailability recovery.
- Explore cloud/serverless build, preview and deployment integrations with **Vercel, Netlify, AWS, Microsoft Azure, Google Cloud (GCP)** and the **Docker** ecosystem, alongside relevant hosted and self-hosted CI providers. Research supported APIs, authentication, events, source metadata, deployment paths, limits and costs; use early provider feedback to prioritize feasible integration work.
- Explore authorized **OpenAI ChatGPT and Anthropic Claude** integrations through general-purpose APIs, supported apps, connectors/plugins or remote MCP where appropriate. Cover repository, issue, PR, CI and release operations, validate real read/write behavior and provider feasibility, and research technical requirements, review and distribution. Do not claim platform approval or native support without evidence. Preserve scoped authorization and confirmation for sensitive actions.
- Keep Google Drive as the accessible default storage; evaluate adapters for S3-compatible and self-hosted storage while keeping the app stateless and data user-controlled. Improve organizations/teams, roles, permissions, activity, onboarding, search, reviews, notifications, accessibility, navigation and performance based on real user needs.
- Consider database-free authentication simplification (e.g. Better Auth) only if it can fully replace all existing Google OAuth paths, including sign-in, sessions, owner/backup Drive consent, scopes and refresh handling. Otherwise keep the working auth implementation. Avoid hard-coded configuration and unnecessary compatibility layers.
- Deliver reproducible API and behavioral Playwright tests, dedicated Google/Drive test environment checks, authorization/failure/recovery tests, operational and integration documentation and a real showcase video showing CI/CD connection, success/failure and artifact download. Report costs, tested compatibility and limitations.
- **Demonstration and user tutorials:** Publish user-facing tutorial videos showing how to configure Harbur, connect the supported CI/CD service or runner, trigger a workflow from a snapshot, inspect logs/failures and retrieve an artifact or release. The existing real showcase may also serve as a tutorial if it explains reproducible usage. Link the videos in the project documentation and explain actual supported behavior, setup and limitations without exposing credentials or private data.

## Willing to learn the following tech stack

TypeScript, TanStack Start, Vite, Google Drive, Playwright.


## Scope and constraints

Preserve the stateless client-driven architecture and user-owned storage. Confirm the eventual independent FOSS implementation repository with mentors. The prototype submission destination is the Harbur branch linked below. Do not recreate Git, modify runners, add a resident CI engine or claim unverified integration approval. Hosted and self-hosted CI/CD are both acceptable. No paid service is required for evaluation.

## Mentors

Rituraj ([@imxade](https://github.com/imxade)). Contact mentors only in the designated official Discord channels.


## Pre-evaluation

Join the [official Discord server](https://discord.gg/5HkAwUjNR) and open the project's forum. Read the [pinned project evaluation post](https://discord.com/channels/1576086775686893618/1576595629273251901) for the complete assessment and submission instructions. Use the project's discussion post for questions and submissions; follow the [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784).

**Prototype submission destination:** [harbur prototype directory](https://github.com/everhush/harbur/tree/prototype-gsoc-2027/PROTOTYPE). Keep the separate FOSS implementation requirement; this branch is the submission destination, not the production codebase. Submit one consolidated prototype covering the project scope; start its PR title with `[PROTOTYPE]`.
