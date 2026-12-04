---
title: "Cloud-OGH: Independent Cloud Service for Streaming Applications"
description: "Research and build an independently deployable cloud service for local-first streaming applications, with secure authorization, capability discovery and live feature integrations."
updated: 2026-12-04
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

**Difficulty:** Advanced. Web services, API integration and authentication experience are useful.

**Program status:** Prospective GSoC 2027 idea, subject to organization acceptance and official program rules. Application prototypes demonstrate ability and do not replace work during the approved coding period.

**Difficulty:** Advanced.

**Preferred skills:** Web application and API development, authentication and networking fundamentals. Experience with streaming services is helpful.

**Program status:** Prospective GSoC 2027 idea, subject to official acceptance and eligibility. Application prototypes are evidence of ability, not official GSoC evaluation work. Agree on a feasible remaining coding scope and prioritized deliverables with mentors within the approved project size. The broader outcomes describe the project vision.

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** Follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Vision

Help streamers use optional cloud features while keeping their recordings and core streaming experience on their own devices.

## Description

Build an independent cloud service for compatible local-first streaming applications. Research which features benefit from hosted infrastructure, select a justified provider architecture and implement a real, independently deployable reference service.

## Expected outcomes and deliverables

Agree on feasible milestones with mentors within the stated project hours. The broader vision guides the work. Follow the applicable assessment and discuss scope changes with mentors.

- **Hosted-platform research:** Investigate YouTube, Twitch, Kick, TikTok LIVE, Instagram Live, Facebook Live and other relevant platforms, including cloud-relevant API capabilities, permissions, account requirements, webhooks, chat, policies and hosted-infrastructure requirements. Reuse OGH's research on direct on-device capabilities; non-cloud research belongs to OGH.
- **Provider model:** evaluate feature-based providers that implement operations behind CSI, resource-based providers that supply user-funded compute/storage for OGH-managed workloads, and hybrid approaches. Compare cost, deployability, privacy, security, interoperability, maintainability and low-end device performance. Document a justified decision rather than preselecting an architecture.
- **Cloud feature inventory:** assess every cloud candidate for hosted-platform feasibility, required data/consent, resource costs, suitable provider model and whether to implement, using OGH's local-feasibility findings rather than repeating them: unified cross-platform chat (`chat.unified`), moderation (`chat.moderation`), always-on commands/timers/polls/giveaways/loyalty bots (`bot.automation`), historical stream/audience/chat analytics (`analytics.history`), transcription/captions (`ai.transcription`), chat/caption translation (`ai.translation`), stream/chat summaries (`ai.summary`), highlight discovery and clips (`ai.clips`), camera-driven VTubing tracking (`avatar.vtubing`), and account/status/maintenance/capability notifications (`provider.notifications`). Avatar rendering and recording archives remain local and are not cloud feature candidates. Research all remaining cloud candidates; select a feasible representative implementation subset for 350 hours.
- **Cloud-backed unified chat:** use OGH's platform-by-platform on-device feasibility assessment. Research cloud-side platform APIs, permissions, lifecycle and hosted integration only where needed. If OGH can adequately support the complete agreed target set locally, do not build a cloud chat backend; otherwise implement the cloud-backed capability. Coordinate the placement decision, shared contract and integration tests without duplicating local research or the OGH-owned chat panel.
- **Cloud Services Interface (CSI):** own the design, versioning, documentation and conformance tests for a provider-neutral contract. Define trusted discovery, browser-based authorization with secure native OAuth/PKCE callback, provider/subject validation, independent multiple-provider accounts, authenticated account-specific capability discovery, feature operations/events, expiry/version compatibility, deduplication, reconnect, revocation and safe disconnection. Coordinate the client contract with OGH, which implements the native consumer. Provider-side account management, payments if needed, quotas and subscriptions belong to the provider; keep schemas, endpoint names and internal design open until research is complete.
- **Reference service:** implement a real independently deployable provider website and service with sign-up/sign-in, authorization/token exchange, account management, capability reporting, selected working feature operations/events, expiry, consent, disconnect and failure states. Choose implementation features based on the feasibility assessment. Deploy on a reachable secure machine/VPS; evaluate OCI/Kubernetes hosting subject to resource eligibility and cost. Document hosting, capacity, resource accounting, least-privilege credentials and self-hosting steps. Do not use mocked data as evidence of working integrations.
- **End-to-end cloud validation:** own the hosted reference-service demo and joint integration acceptance. Show the actual OGH cloud-connect UI opening the provider website, sign-up/login, secure authorization callback, discovering/enabling account capabilities, and using real implemented cloud features during a live multistreaming broadcast. Record a technical demonstration of the independent service starting/deploying and functioning with the client, with reproducible setup and deployment evidence. Reuse the OGH client builds and stream demonstration; do not require Cloud-OGH to rebuild the native applications.
- **Testing and documentation:** cover independent accounts, consent failures, invalid identities/versions, capability changes/expiry, duplicate/lost events, denied features, provider outages and notification preferences (promotions require explicit opt-in). Publish the feature/platform feasibility matrix, provider-model decision, versioned CSI contract, chosen features, security/privacy and cost trade-offs, reproducible deployment, contract/CI and hosted end-to-end test results, and honest limitations.
- **Demonstration and user tutorials:** Publish a tutorial covering reference-service deployment, account setup, secure authorization from the OGH client, capability discovery and use of the implemented cloud features during a real broadcast. Reuse the existing end-to-end showcase where it teaches reproducible setup and usage. Link the videos in the project documentation and explain actual supported behavior, setup and limitations without exposing credentials or private data.

## Willing to learn the following tech stack

TypeScript, Vinext, PostgreSQL, Kubernetes.


## Scope and constraints

No primary media relay, transcoding, cloud fan-out, hosted recording archives or automatic recording uploads. Local recording, rendering and non-cloud research are outside scope. Use consented transient inputs only where necessary. Standalone repository to be confirmed.

## Mentors

Rituraj ([@imxade](https://github.com/imxade)). Contact mentors only in the designated official Discord channels.


## Pre-evaluation

Join the [official Discord server](https://discord.gg/5HkAwUjNR) and open the project's forum. Read the [pinned project evaluation post](https://discord.com/channels/1576086775686893618/1576595623619203233) for the complete assessment and submission instructions. Use the project's discussion post for questions and submissions; follow the [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784).

**Prototype submission destination:** Confirm the independent provider repository with mentors, then follow the submission instructions. Submit one consolidated prototype covering the project scope; start its PR title with `[PROTOTYPE]`.
