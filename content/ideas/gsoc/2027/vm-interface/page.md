---
title: "VM Interface: Create, Manage and Operate Virtual Machines"
description: "Extend the Kubernetes-native virtualization service with a management dashboard, advanced VM capabilities and unified APIs for humans and agents, including native Windows and Android demonstrations."
updated: 2026-12-25
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

**Difficulty and skills:** Advanced · Linux, TypeScript, Kubernetes fundamentals and virtualization.

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** If you are not a server member, [join the official Discord server](https://discord.gg/w9Bv83aex3) first.

## Description

[VM Interface](https://github.com/everhush/vm_interface) is a Kubernetes-native virtualization service for creating, configuring and operating persistent virtual computers. A shared set of authorized APIs serves dashboard users, scripts and agents, enabling interactive and automated computer operation. Extend its management, hardware and operational capabilities for practical development, testing and remote-computer workflows.

## Expected outcomes and deliverables

- Develop production identity, workspace management, a responsive dashboard and an authenticated browser console.
- Extend VM configuration, resource management, storage, networking, transfers and operational recovery.
- Qualify advanced virtualization capabilities on eligible hardware, including accelerators and live resource changes.
- Demonstrate real Windows x86-64 and native Android ARM64 software testing through the APIs, alongside Linux workflows and independent acceptance.
- Validate on local K3s with real compatible hardware; managed Kubernetes (such as AWS EKS) testing is preferred where feasible, not mandatory, and publish reproducible tests, API documentation, product demonstrations and tutorials.

## Willing to work with the following tech stack

TypeScript, Vinext, Vite+, Kubernetes (KubeVirt, CDI, CloudNativePG), PostgreSQL, noVNC, Playwright.

## Mentors

| Name | Discord |
| --- | --- |
| Rohith | Pinjinx |
| Rituraj | Rituraj |

## Pre-evaluation

Join the [official Discord server](https://discord.gg/w9Bv83aex3) and open the project's forum. Read the [pinned project evaluation post](https://discord.com/channels/1576086775686893618/1576595608565850123) for the complete assessment and submission instructions. Use the project's discussion post for questions and submissions; follow the [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784).

Test on your own suitable local machine with K3s. No remote or managed cluster is required.

**Prototype submission destination:** [vm_interface prototype directory](https://github.com/everhush/vm_interface/tree/prototype-gsoc-2027/PROTOTYPE). Submit one consolidated prototype demonstrating as much of the prescribed assessment as feasible; start its PR title with `[PROTOTYPE]`.
