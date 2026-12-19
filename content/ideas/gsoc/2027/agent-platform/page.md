---
title: "Agent Platform: Reusable Chatbots for Projects and Communities"
description: "Complete a shared platform for configurable chat agents across web and messaging channels, with persistent context, provider handoffs, scheduled workflows and authorized external API operations."
updated: 2026-12-09
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Description

[Agent Platform](https://github.com/everhush/AgentPlatform) is a shared, multi-tenant platform for configurable AI bots that support communities, businesses and other workflows. Bots can use persistent knowledge, independently configured messaging connections and authorized external APIs to answer questions, coordinate with staff and carry out durable tasks. The project advances the platform's real-world usability, integrations and operational reliability.

## Technical specification

[Living technical specification and architecture](https://github.com/everhush/AgentPlatform/blob/main/docs/spec.md).

## Expected outcomes and deliverables

- Extend tenant, bot and connection management, with a shared EVE-based runtime for Discord, WhatsApp Business and browser chat, including voice and attachments.
- Enable durable conversations, staff handoffs, authorized outbound communication, external API operations and scheduled work.
- Qualify the integrated Kubernetes deployment, including identity, isolation, recovery and reliable execution.
- Demonstrate configurable bots for customer support, product research using the X API, and booking management using an external booking API. An organizational or SME assistant is another possible use case.
- Publish reproducible tests, a product showcase and user tutorials covering setup, messaging, external APIs and handoffs.

See the [implementation issues](https://github.com/everhush/AgentPlatform/issues) and the living specification for detailed requirements.

## Willing to work with the following tech stack

TypeScript, Vinext, Vite+, Vercel EVE, Chat SDK, PostgreSQL, Kubernetes (CloudNativePG, Argo CD), Playwright.

## Mentors

| Discord server name | GitHub ID |
| --- | --- |
| Rituraj | [imxade](https://github.com/imxade) |
| TODO | TODO |

## Pre-evaluation

Join the [official Discord server](https://discord.gg/5HkAwUjNR) and open the project's forum. Read the [pinned project evaluation post](https://discord.com/channels/1576086775686893618/1576595626890760263) for the complete assessment and submission instructions. Use the project's discussion post for questions and submissions; follow the [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784).

**Prototype submission destination:** [AgentPlatform prototype directory](https://github.com/everhush/AgentPlatform/tree/prototype-gsoc-2027/PROTOTYPE). Submit one consolidated prototype covering the project scope; start its PR title with `[PROTOTYPE]`.
