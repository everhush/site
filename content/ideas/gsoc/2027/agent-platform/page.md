---
title: "Agent Platform: Reusable Chatbots for Projects and Communities"
description: "Complete a shared platform for configurable chat agents across web and messaging channels, with persistent context, provider handoffs, scheduled workflows and authorized external API operations."
updated: 2026-12-04
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

**Difficulty:** Advanced. TypeScript, web development and API integration experience are useful.

**Program status:** Prospective GSoC 2027 idea, subject to organization acceptance and official program rules. Application prototypes demonstrate ability and do not replace work during the approved coding period.

**Difficulty:** Advanced.

**Preferred skills:** TypeScript, web application development and API fundamentals. Experience with databases, messaging APIs or Kubernetes is helpful.

**Program status:** Prospective GSoC 2027 idea, subject to official acceptance and eligibility. Application prototypes are evidence of ability, not official GSoC evaluation work. Agree on a feasible remaining coding scope and prioritized deliverables with mentors within the approved project size. The broader outcomes describe the project vision.

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** Follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Vision

Build configurable chatbots that help communities and organizations answer questions, coordinate with staff and manage everyday workflows across messaging platforms.

## Description

[Agent Platform](https://github.com/everhush/AgentPlatform) enables organizations and individuals to create configurable logical bots for communities, customer support, booking and other workflows. It uses a shared multi-tenant application and agent runtime, with persistent bot-owned context, conversations, instructions and replaceable provider-owned connections. The qualified K3s/GitOps foundation, PostgreSQL schema and scoped conversation repositories, Better Auth sessions, tenant registration/basic roles, basic bot settings/dashboard, encrypted vault CRUD, durable task records/leases/fencing and basic database/Secret restoration already exist. An isolated EVE/Chat SDK probe is qualified; integration into the main application is not. Complete the application and validate genuine real-world interactions.

## Technical specification

[Agent Platform: living specification and architecture](https://github.com/everhush/AgentPlatform/blob/main/docs/spec.md)

Read the specification before implementation and revisit it as it evolves. It defines the shared runtime, Kubernetes deployment, architecture diagrams, integration contracts and acceptance requirements. The approved idea and pinned evaluation define the GSoC scope.

## Expected outcomes and deliverables

Agree on feasible milestones with mentors within the stated project hours. The broader vision guides the work. Follow the applicable assessment and discuss scope changes with mentors.

- **Tenant and bot management:** Complete missing membership/role lifecycle, capability revocation, per-bot AI endpoint/model/key configuration and registered adapter connection setup, rotation, revocation and destination linking. Reuse the existing dashboard, sessions and encrypted vault; preserve bot context/history when external identities change.
- **Unified agent and messaging interface:** Integrate the qualified EVE probe into the shared Kubernetes application. Register Discord, WhatsApp Business and the authenticated `@chat-adapter/web` through EVE's `chatSdkChannel`; connect canonical conversation repositories to real agent turns, scoped history search and provider-only shared knowledge. Use EVE-native tools/delegation, not parallel message or agent APIs. Keep user interaction portable through ordinary text, without requiring platform-specific buttons or slash commands.
- **Browser interaction:** Add the integrated bot Chat view with response streaming, history, reconnect, backend speech-to-text, client TTS and authorized attachments. Submit recognized text once through the Web adapter; keep non-chat resource operations distinct.
- **Provider handoff:** Implement durable linked interactions and authorized bidirectional replies to the original requester, including provider-initiated communication where permitted. Answer directly from authorized knowledge before escalating. Test multiple eligible routes, no eligible routes, revoked destinations and accepted versus confirmed delivery; never invent a recipient or promise a follow-up without a durable workflow. Support authorized owner-initiated outbound text independently of an inbound turn.
- **External API capabilities:** Allow bot instructions to describe documented external APIs. Resolve named secret references only inside the trusted executor, enforce destination/network and delegated/background permissions and keep plaintext out of model context. Avoid hard-coded business integrations.
- **Durable execution:** Implement EVE workers, task dependencies, one-time/recurring/event schedules, quotas, cursor processing and outbox delivery on the existing durable records, leases and fencing. Validate restart, cancellation, duplicate events and retry behavior.
- **Production qualification:** Run the whole stack in one authorized OKE cluster, with CNPG PostgreSQL, stable HTTPS, live Google OAuth, independent OCI backup/PITR and fresh-cluster restoration. Exercise dashboard flows, tenant isolation, capability revocation and sandbox/secret boundaries.
- **Real use cases and acceptance:** Demonstrate the three integrations below using independently configured logical bots on the same shared platform. Use actual authorized accounts, isolated test records and cleanup, real API and adapter outcomes, reproducible tests and a comprehensive showcase. Do not implement separate product-specific engines or present mocked responses as live results.
- **Demonstration and user tutorials:** Publish a comprehensive demonstration of the delivered platform and practical tutorials showing how a new provider creates/configures a bot, connects Discord/WhatsApp Business, uses the integrated browser chat, and configures a real supported external-API workflow. Show actual handoffs, replies and unavailable-route behavior. Link the videos in the project documentation and explain actual supported behavior, setup and limitations without exposing credentials or private data.

### Illustrative use cases and required demonstrations

1. **Customer support (Discord and WhatsApp Business):** Configure a bot with provider-supplied knowledge and designated staff destinations. Answer routine questions directly; forward unresolved questions to an authorized staff group or individual, persist the linked interaction and return authorized replies to the original customer. Demonstrate unavailable or revoked routes without false escalation promises, and independent owner-initiated messages to eligible recipients.
2. **Product research and marketing (X):** Configure a separate bot to periodically discover product-relevant posts and replies using the official X API, identify relevant conversations, and provide useful product information and permitted follow-ups where automated replies are allowed and necessary approvals are obtained. Use stored prompts, durable schedules and scoped API credentials; this is an external API use case, not an X messaging adapter or a dedicated marketing service.
3. **Booking management:** Configure an ordinary bot through system instructions and a named secret for a documented hosted booking API (e.g. coss.com Scheduling, SuperSaaS or LibreBooking, subject to verified API coverage). Demonstrate working-hours/timezone configuration, exceptions, live availability, guest reservations with authoritative booking references, verified ownership before earlier/later rescheduling or cancellation, and duplicate/conflict protection. When a provider becomes unavailable, identify affected customers, notify them and ask for their choice of alternative slots; never silently move or cancel bookings. Verify reminders, retries, actual reservation state and notification failures separately. No separate booking engine or database.

An additional illustration is an **organizational or SME assistant**: maintainers or staff contribute general knowledge through designated provider destinations; contributors and employees ask questions, retrieve authorized project/company records and arrange meetings with durable confirmations and reminders. An SME may also use its configured agent to identify relevant government tenders and grants, assist with application preparation and track deadlines. Domain records, access rules, meeting availability and business decisions remain tenant-owned. This illustrates the same reusable capabilities as an example use case.

## Willing to learn the following tech stack

TypeScript, Vinext, Vite+, Vercel EVE, Chat SDK, PostgreSQL, Kubernetes (CloudNativePG, Argo CD), Playwright.


## Scope and constraints

Run the complete application and database inside the same target Kubernetes cluster. One shared runtime by default, with tenant/bot-scoped authorization and data. External platform identities are provider-owned. No parallel chat transport, separate bot runtime deployment by default, dummy success or silent provider substitution. Respect platform permissions and real service limitations.

## Mentors

Rituraj ([@imxade](https://github.com/imxade)). Contact mentors only in the designated official Discord channels.


## Pre-evaluation

Join the [official Discord server](https://discord.gg/5HkAwUjNR) and open the project's forum. Read the [pinned project evaluation post](https://discord.com/channels/1576086775686893618/1576595626890760263) for the complete assessment and submission instructions. Use the project's discussion post for questions and submissions; follow the [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784).

**Prototype submission destination:** [AgentPlatform prototype directory](https://github.com/everhush/AgentPlatform/tree/prototype-gsoc-2027/PROTOTYPE). Submit one consolidated prototype covering the project scope; start its PR title with `[PROTOTYPE]`.
