---
title: "Agent Platform: Reusable Chatbots for Projects and Communities"
description: "Agent Platform enables organizations and individuals to create configurable logical bots for communities, customer support, booking and other workflows. It uses a shared multi-tenant application and agent runtime, with persistent bot-owned context, conversations, instructions and replaceable provider-owned connections. The qualified K3s/GitOps foundation, PostgreSQL schema and scoped conversation repositories, Better Auth sessions, tenant registration/basic roles, basic bot settings/dashboard, encrypted vault CRUD, durable task records/leases/fencing and basic database/Secret restoration already exist. An isolated EVE/Chat SDK probe is qualified; integration into the main application is not. Complete the application and validate genuine real-world interactions."
updated: 2026-11-29
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

> **Important: Read all rules first.** Before contacting mentors, beginning an MVP or preparing a proposal, read every message in the [official rules channel](https://discord.com/channels/1576086775686893618/1576086775686893620) and follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Description

[Agent Platform](https://github.com/everhush/AgentPlatform) enables organizations and individuals to create configurable logical bots for communities, customer support, booking and other workflows. It uses a shared multi-tenant application and agent runtime, with persistent bot-owned context, conversations, instructions and replaceable provider-owned connections. The qualified K3s/GitOps foundation, PostgreSQL schema and scoped conversation repositories, Better Auth sessions, tenant registration/basic roles, basic bot settings/dashboard, encrypted vault CRUD, durable task records/leases/fencing and basic database/Secret restoration already exist. An isolated EVE/Chat SDK probe is qualified; integration into the main application is not. Complete the application and validate genuine real-world interactions.

## Architecture overview

The diagram shows the proposed shared platform architecture and the integration boundaries. Browser and external messaging adapters enter through the same EVE Chat SDK channel. The logical bots retain their own scoped state and authorization. This is the target architecture, not a claim that every component is already implemented.

~~~mermaid
flowchart TB
  subgraph Providers["Provider-owned platform identities (connected per logical bot)"]
    IdentityA["Bot A provider-owned application identity"]
    IdentityB["Bot B provider-owned application identity"]
    IdentityN["Additional bot connections"]
  end
  subgraph Platform["Shared multi-tenant chatbot platform"]
    Dashboard["Provider dashboard<br/>bot and connection management"]
    Auth["Tenant authentication and authorization"]
    Bots["Tenant-scoped logical bots<br/>configuration and optional system prompt"]
    Registry["Bot-scoped platform connections<br/>credentials, capabilities and provider destinations"]
    EveChatSDK["EVE Chat SDK channel<br/>platform adapters, per-connection auth"]
    Gateway["Unified gateway<br/>backend identity, authorization and routing"]
    Conversation["Canonical conversation history<br/>isolated per conversation"]
    Knowledge["Persistent shared bot context<br/>general knowledge from provider destinations only"]
    Runtime["Shared EVE runtime pool<br/>conversation-aware agent sessions"]
    Scheduler["Durable scheduler and task workers"]
    Outbox["Authorized outbound dispatcher / outbox"]
    Tools["Common agent tools"]
    Vault["Encrypted bot secret vault<br/>all conversations or selected provider destinations"]
    Executor["Trusted API request executor<br/>conversation scope and approved API destination checks"]
    DB[("Shared PostgreSQL<br/>tenant-scoped records and retained files")]
    Auth --> Dashboard
    Dashboard --> Bots
    Bots --> Registry
    Registry --> EveChatSDK
    EveChatSDK <--> Gateway
    Gateway --> Conversation
    Conversation <-->|"authorized messages and opaque reply references"| Runtime
    Runtime <-->|"authorized reads and provider-only updates"| Knowledge
    Runtime <--> Tools
    Dashboard --> Vault
    Runtime -->|"authorized API requests with secret references"| Executor
    Vault -->|"server-side credential resolution"| Executor
    Runtime --> Outbox
    Scheduler <--> Runtime
    Dashboard <--> DB
    Bots <--> DB
    Gateway <--> DB
    Conversation <--> DB
    Knowledge <--> DB
    Runtime <-->|"scoped execution state"| DB
    Scheduler <--> DB
    Outbox <--> DB
    Outbox --> Gateway
  end
  External["Tenant and third-party APIs<br/>external business records and capabilities"]
  Executor <-->|"authorized credential-bearing requests"| External
  Runtime <-->|"permitted ordinary API requests"| External
  IdentityA <-->|"adapter-managed events and delivery"| EveChatSDK
  IdentityB <-->|"adapter-managed events and delivery"| EveChatSDK
  IdentityN <-->|"adapter-managed events and delivery"| EveChatSDK
~~~

## Expected outcomes and deliverables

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

An additional illustration is an **organizational or SME assistant**: maintainers or staff contribute general knowledge through designated provider destinations; contributors and employees ask questions, retrieve authorized project/company records and arrange meetings with durable confirmations and reminders. An SME may also use its configured agent to identify relevant government tenders and grants, assist with application preparation and track deadlines. Domain records, access rules, meeting availability and business decisions remain tenant-owned. This illustrates the same reusable capabilities rather than an additional mandatory product.

## Willing to learn the following tech stack

TypeScript, Vinext, Vite+, Vercel EVE, Chat SDK, PostgreSQL, Kubernetes (CloudNativePG, Argo CD), Playwright.


## Scope and constraints

Run the complete application and database inside the same target Kubernetes cluster. One shared runtime by default, with tenant/bot-scoped authorization and data. External platform identities are provider-owned. No parallel chat transport, separate bot runtime deployment by default, dummy success or silent provider substitution. Respect platform permissions and real service limitations.

## Mentors

Rituraj ([@imxade](https://github.com/imxade)). Contact mentors only in the designated official Discord channels.


## Pre-evaluation

Contact mentors in the [official Discord server](https://discord.gg/5HkAwUjNR) and use the [GSoC 2027 evaluation post](https://discord.com/channels/1576086775686893618/1576595626890760263) for the assessment and clarifications. Follow the [MVP submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235) and [proposal requirements](https://discord.com/channels/1576086775686893618/1576086775686893620/1576211760606617771). [MVP submission directory](https://github.com/everhush/AgentPlatform/tree/prototype-submission/MVP).

**Required MVP submission:** Before the evaluation period begins, build a working MVP demonstrating the proposed work within this idea's scope; it need not be a finished production product. Submit its source and reproduction instructions by pull request to the designated project repository's `prototype-submission` branch, under `MVP/<GitHub username>/`. Include a working demonstration video link in the MVP README and proposal, and the final demo video in the final proposal. For deployable projects include a live demo URL and safe testing instructions, or agree on a suitable alternative with mentors. Follow the [MVP and video submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235). Complete as much of the agreed scope as feasible; do not reserve finished work for GSoC.

**Demonstration video:** Show one comprehensive walkthrough of the actual Kubernetes-hosted application: bot creation and configuration, real two-way Discord and WhatsApp Business messages, provider handoff and reply, multiple eligible and zero eligible provider routes, owner-initiated communication where permitted, configuration changes, and other completed functionality. Protect credentials and personal information. Share short progress videos in the project forum where useful.
