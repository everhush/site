---
title: "VM Interface: Create, Manage and Operate Virtual Machines"
description: "VM Interface is an API-based virtualization service for creating, configuring and operating persistent virtual computers. Humans use a dashboard and authorized scripts or agents use the same APIs, making hands-free computer operation possible without a separate agent platform. The existing Kubernetes-native KubeVirt backend has hosted-qualified lifecycle, declarative configuration, account-scoped API keys and basic quotas, durable operations, persistent disks, CDI import, BIOS/UEFI boot, cold CPU/RAM changes, authenticated RFB console and input ownership, screenshots, recordings, bounded file exchange, private TCP tunneling, restart recovery and a working Linux application showcase. Extend that foundation into a reliable, production-ready service."
updated: 2026-11-29
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

> **Important: Read all rules first.** Before contacting mentors, beginning an MVP or preparing a proposal, read every message in the [official rules channel](https://discord.com/channels/1576086775686893618/1576086775686893620) and follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Description

[VM Interface](https://github.com/everhush/vm_interface) is an API-based virtualization service for creating, configuring and operating persistent virtual computers. Humans use a dashboard and authorized scripts or agents use the same APIs, making hands-free computer operation possible without a separate agent platform. The existing Kubernetes-native KubeVirt backend has hosted-qualified lifecycle, declarative configuration, account-scoped API keys and basic quotas, durable operations, persistent disks, CDI import, BIOS/UEFI boot, cold CPU/RAM changes, authenticated RFB console and input ownership, screenshots, recordings, bounded file exchange, private TCP tunneling, restart recovery and a working Linux application showcase. Extend that foundation into a reliable, production-ready service.

## Expected outcomes and deliverables

- **Production accounts and dashboard:** Implement OIDC/OAuth, durable workspace membership, human-account authorization and a responsive dashboard for creation, lifecycle, quotas, media, desired/effective configuration and advanced schema-driven editing.
- **Browser console:** Use the existing authenticated RFB/WSS gateway, leases and human-priority takeover in a noVNC viewer with reconnect, screenshot and recording controls; extend display metadata, resize/orientation and supported input modes.
- **Capacity and hardware:** Expand eligible-node capacity/reservations, accelerator and overhead accounting, verified image catalogs, Secure Boot/vTPM, advanced virtual devices and permitted hotplug. Qualify live CPU/RAM changes, migration, GPU/vGPU and virtio-mem on eligible hardware.
- **Storage:** Extend existing persistent disks and exchange volumes to guest boot-disk/partition/filesystem growth, whole-VM cloning, pause/resume, CSI snapshots, backup, restore and retention. Qualify consistency and recovery; do not repeat already-tested cold disk operations.
- **Transfers, networking and operations:** Extend bounded exchange to large/resumable and supported guest-native transfers, configurable networking/DNS/egress and authorized public guest application exposure. Add operation progress, safe cancellation/retry, diagnostics, privacy and artifact lifecycle controls.
- **Guest qualification:** Use the same authenticated APIs to boot real Windows x86-64 and native Android ARM64 guests, upload/install/launch software or APKs, verify operation, exchange files and retrieve playable recordings. Reuse the completed Linux showcase; qualify all three with the outstanding independent native-device acceptance (three consecutive comprehensive reviewed passes).
- **Production deployment:** Qualify the existing Kubernetes-native architecture on an operator-authorized KVM cluster, including real node/storage failure recovery, security, observability, resource pressure and upgrades. Evaluate AWS EKS as the production target described in the technical design, with verified eligible KVM node pools; K3s qualification does not prove EKS compatibility. Extend existing tests, REST/OpenAPI documentation, versioned ComputerSpec/capability schemas, capability matrix and reproducible demonstration.
- **Demonstration and user tutorials:** Publish a comprehensive product demonstration and practical tutorials for creating, configuring and operating a persistent VM through the dashboard and documented APIs, including authorized console access, file exchange and recording retrieval. Include the actual Windows and native ARM64 Android showcases; the tutorial video is separate from the guest-recording artifacts. Link the videos in the project documentation and explain actual supported behavior, setup and limitations without exposing credentials or private data.

### Illustrative use cases and required demonstrations

The same documented REST/OpenAPI and authorized console interfaces must serve both people and API clients. No special SDK or separate agent runtime is required.

1. **Human Linux desktop:** Create or reuse a persistent Linux VM, open its authenticated noVNC viewer, install/use an application, exchange files and stop/restart with data intact. Reuse the already qualified Linux workflow; extend it through the new dashboard.
2. **API-driven computer operation:** Observe the real display, send authorized keyboard/pointer input, verify a fresh frame, upload client file bytes and download guest output. Demonstrate shared observation, human-priority input takeover (e.g. for an interactive login), release and opt-in recording retrieval.
3. **Windows software test:** On compatible x86-64 KVM hardware, use licensed media and verified UEFI/Secure Boot/vTPM/drivers as applicable; create and boot/install Windows, upload actual installer bytes, install and launch software via console or authorized guest-native access, verify visible execution, and return the VM reference, observed results and playable recording through the API.
4. **Native ARM64 Android APK test:** On compatible ARM64 hardware and Android/AOSP media, create and boot the guest, upload actual APK bytes, install and launch it through supported controls or authorized guest-native access, run defined functional/UI checks and return the VM reference, results and playable recording. Record API level, ABI, image and actual input/device limitations.
5. **GPU workstation/training:** On an eligible node, validate assigned passthrough/vGPU devices and guest drivers before advertising acceleration; report unavailable profiles explicitly.
6. **Resource reconfiguration:** Increase CPU/RAM/disk within quota; distinguish live updates, migration and controlled restarts, verify effective state and guest filesystem enlargement, and evaluate virtio-mem separately.
7. **Hosted guest application:** Expose an approved guest port through a scoped, expiring gateway, verify access and revoke it without exposing console or cluster management.
8. **Parallel isolated computers:** Exercise two accounts creating VMs and exchanging files concurrently; verify neither can enumerate or modify the other's VMs, keys, disks or console sessions.

The Windows and native Android demonstrations are required real end-to-end guest showcases, using documented APIs against a deployed instance, with independent acceptance evidence as specified above. The Linux showcase is already implemented. The other scenarios illustrate the remaining extensions and applicable conformance checks; conditional hardware features must be validated before advertising them.

## Willing to learn the following tech stack

TypeScript, Vinext, Vite+, Kubernetes (KubeVirt, CDI, CloudNativePG), PostgreSQL, noVNC, Playwright.


## Scope and constraints

KubeVirt is the sole full-VM lifecycle owner. All deployments are Kubernetes-native; the technical design targets AWS EKS for production qualification, while the MVP may use a suitable authorized Kubernetes/KVM cluster. No paid resources are required for evaluation. Keep raw hypervisor/cluster access private and respect guest isolation, authorization, human takeover and operator-controlled resources. Do not duplicate already-qualified core APIs or claim support for untested hardware.

## Mentors

Rituraj ([@imxade](https://github.com/imxade)). Contact mentors only in the designated official Discord channels.


## Pre-evaluation

Contact mentors in the [official Discord server](https://discord.gg/5HkAwUjNR) and use the [GSoC 2027 evaluation post](https://discord.com/channels/1576086775686893618/1576595608565850123) for the assessment and clarifications. Follow the [MVP submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235) and [proposal requirements](https://discord.com/channels/1576086775686893618/1576086775686893620/1576211760606617771). [MVP submission directory](https://github.com/everhush/vm_interface/tree/prototype-submission/MVP).

**Required MVP submission:** Before the evaluation period begins, build a working MVP demonstrating the proposed work within this idea's scope; it need not be a finished production product. Submit its source and reproduction instructions by pull request to the designated project repository's `prototype-submission` branch, under `MVP/<GitHub username>/`. Include a working demonstration video link in the MVP README and proposal, and the final demo video in the final proposal. For deployable projects include a live demo URL and safe testing instructions, or agree on a suitable alternative with mentors. Follow the [MVP and video submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235). Complete as much of the agreed scope as feasible; do not reserve finished work for GSoC.

**Demonstration video:** Show one comprehensive walkthrough of the real dashboard, native ARM64 Android APK and Windows software test cases, documented API calls, VM lifecycle and configuration changes, actual console observation/input, file upload/download and retrieval of playable guest recordings. Include other completed features and show actual results, not simulated output. The walkthrough is separate from the two guest recording artifacts. Protect credentials and personal information. Share short progress videos in the project forum where useful.
