---
title: "OGH: Local-first Live Streaming for Mobile and Desktop"
description: "Extend the existing Android streaming application to Windows and Linux with native capture, scene composition, multistreaming, local recordings and cloud capability integration."
updated: 2026-12-04
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

**Difficulty:** Advanced. Native application development, media processing and testing experience are useful.

**Program status:** Prospective GSoC 2027 idea, subject to organization acceptance and official program rules. Application prototypes demonstrate ability and do not replace work during the approved coding period.

**Difficulty:** Advanced.

**Preferred skills:** Application development and operating-system fundamentals. Experience with Kotlin, audio/video or native APIs is helpful.

**Program status:** Prospective GSoC 2027 idea, subject to official acceptance and eligibility. Application prototypes are evidence of ability, not official GSoC evaluation work. Agree on a feasible remaining coding scope and prioritized deliverables with mentors within the approved project size. The broader outcomes describe the project vision.

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** Follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Vision

Help creators stream from mobile and desktop devices with local recording, flexible scenes and direct connections to streaming platforms.

## Description

[OGH](https://github.com/AOSSIE-Org/Ogh) is a local-first Android streaming application. Extend it to a practical mobile and desktop live-production tool with native capture, composition, recording and direct multistreaming. The Android app already captures camera/screen and audio, encodes once and streams to multiple RTMP destinations, including YouTube and Twitch.

## Expected outcomes and deliverables

Agree on feasible milestones with mentors within the stated project hours. The broader vision guides the work. Follow the applicable assessment and discuss scope changes with mentors.

- Extend the existing shared Kotlin/Compose UI with a [shared desktop foundation](https://github.com/AOSSIE-Org/Ogh/issues/17) and working [Windows](https://github.com/AOSSIE-Org/Ogh/issues/20) and [Linux Wayland](https://github.com/AOSSIE-Org/Ogh/issues/21) capture/streaming clients alongside Android, with native permissions and real encoded audio/video output; reuse the existing Android capture and single-encode multistream pipeline. Produce Android APK and Windows/Linux executables as reproducible GitHub Actions artifacts.
- Implement [scenes](https://github.com/AOSSIE-Org/Ogh/issues/18), [visual editing](https://github.com/AOSSIE-Org/Ogh/issues/23), [transitions](https://github.com/AOSSIE-Org/Ogh/issues/24), [multi-source composition](https://github.com/AOSSIE-Org/Ogh/issues/22), [audio mixing](https://github.com/AOSSIE-Org/Ogh/issues/27), [local recording](https://github.com/AOSSIE-Org/Ogh/issues/19) and [low-end-device performance](https://github.com/AOSSIE-Org/Ogh/issues/28).
- Own all non-cloud research: native capture/encoding, desktop/mobile production, local storage and recording workflows, on-device feature feasibility and low-end-device performance. Research and implement a local recording archive/library, with recordings saved to user-selected local storage, browsable and accessible without a network or provider account. No hosted recording archive or automatic upload.
- Own the unified in-app [chat panel and reply UX](https://github.com/AOSSIE-Org/Ogh/issues/26): chronological messages with platform/channel attribution, explicit reply destination, read/write permissions, send outcomes and reconnect/error states without interrupting streaming. Research and validate direct on-device chat feasibility for the complete agreed target-platform set, including **YouTube, Twitch, Kick, TikTok LIVE, Instagram Live and Facebook Live**, other agreed targets, platform read/send APIs, authorization, restrictions and lifecycle. Document a platform-by-platform feasibility verdict. If adequate local coverage is possible, implement it locally; otherwise share the findings with Cloud-OGH for its cloud-backed capability. Coordinate the placement decision without duplicating research or implementing a separate chat backend. Test at least two sources and correct reply routing.
- Implement only the native client side of the versioned Cloud Services Interface (CSI) defined by Cloud-OGH: provider connection UI, secure native authorization callback, independent connections to multiple provider accounts, capability-driven controls and operations/events, safe credential handling and disconnection. Consume the shared contract; do not design a competing protocol or implement the provider. Keep provider failures isolated from local streaming.
- Demonstrate real video/audio multistreaming to multiple destinations and working builds on Android, Windows and Linux, with a technical showcase explaining actual client behavior. Verify native permissions, encoded output, device behavior, errors, security and cleanup using [RTMP tests](https://github.com/AOSSIE-Org/Ogh/issues/16) and [cross-platform QA](https://github.com/AOSSIE-Org/Ogh/issues/29). Validate the client interface against Cloud-OGH's contract and, when available, its compatible reference service; reuse joint integration evidence rather than requiring a second cloud deployment or feature demonstration. Publish reproducible builds, tests and documentation.
- **Demonstration and user tutorials:** Publish user tutorials showing how to install and use the Android, Windows and Linux clients, configure capture, compose scenes, multistream and access local recordings. Include the native cloud connection controls where implemented; reuse shared integration footage instead of duplicating the cloud service tutorial. Link the videos in the project documentation and explain actual supported behavior, setup and limitations without exposing credentials or private data.

## Willing to learn the following tech stack

Kotlin, Compose Multiplatform, Android, native media capture and encoding, RTMP/RTMPS.


## Scope and constraints

All recordings and archives remain local. Local capture, composition, recording and direct streaming work without a cloud provider. Cloud research, contract design and provider implementation are outside this idea. The native client submission destination is the OGH prototype branch linked below.

## Mentors

Rituraj ([@imxade](https://github.com/imxade)). Contact mentors only in the designated official Discord channels.


## Pre-evaluation

Join the [official Discord server](https://discord.gg/5HkAwUjNR) and open the project's forum. Read the [pinned project evaluation post](https://discord.com/channels/1576086775686893618/1576595632062337115) for the complete assessment and submission instructions. Use the project's discussion post for questions and submissions; follow the [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784).

**Prototype submission destination:** [OGH prototype directory](https://github.com/AOSSIE-Org/Ogh/tree/prototype-gsoc-2027/PROTOTYPE). Submit native client work here and coordinate integration evidence with Cloud-OGH. Submit one consolidated prototype covering the project scope; start its PR title with `[PROTOTYPE]`.
