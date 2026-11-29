---
title: "OGH: Local-first Live Streaming for Mobile and Desktop"
description: "OGH is a local-first Android streaming application. Extend it to a practical mobile and desktop live-production tool with native capture, composition, recording and direct multistreaming. The Android app already captures camera/screen and audio, encodes once and streams to multiple RTMP destinations, including YouTube and Twitch."
updated: 2026-11-29
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

> **Important: Read all rules first.** Before contacting mentors, beginning an MVP or preparing a proposal, read every message in the [official rules channel](https://discord.com/channels/1576086775686893618/1576086775686893620) and follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Description

[OGH](https://github.com/AOSSIE-Org/Ogh) is a local-first Android streaming application. Extend it to a practical mobile and desktop live-production tool with native capture, composition, recording and direct multistreaming. The Android app already captures camera/screen and audio, encodes once and streams to multiple RTMP destinations, including YouTube and Twitch.

## Expected outcomes and deliverables

- Extend the existing shared Kotlin/Compose UI with a [shared desktop foundation](https://github.com/AOSSIE-Org/Ogh/issues/17) and working [Windows](https://github.com/AOSSIE-Org/Ogh/issues/20) and [Linux Wayland](https://github.com/AOSSIE-Org/Ogh/issues/21) capture/streaming clients alongside Android, with native permissions and real encoded audio/video output; reuse the existing Android capture and single-encode multistream pipeline. Produce Android APK and Windows/Linux executables as reproducible GitHub Actions artifacts.
- Implement [scenes](https://github.com/AOSSIE-Org/Ogh/issues/18), [visual editing](https://github.com/AOSSIE-Org/Ogh/issues/23), [transitions](https://github.com/AOSSIE-Org/Ogh/issues/24), [multi-source composition](https://github.com/AOSSIE-Org/Ogh/issues/22), [audio mixing](https://github.com/AOSSIE-Org/Ogh/issues/27), [local recording](https://github.com/AOSSIE-Org/Ogh/issues/19) and [low-end-device performance](https://github.com/AOSSIE-Org/Ogh/issues/28).
- Own all non-cloud research: native capture/encoding, desktop/mobile production, local storage and recording workflows, on-device feature feasibility and low-end-device performance. Research and implement a local recording archive/library, with recordings saved to user-selected local storage, browsable and accessible without a network or provider account. No hosted recording archive or automatic upload.
- Own the unified in-app [chat panel and reply UX](https://github.com/AOSSIE-Org/Ogh/issues/26): chronological messages with platform/channel attribution, explicit reply destination, read/write permissions, send outcomes and reconnect/error states without interrupting streaming. Research and validate direct on-device chat feasibility for the complete agreed target-platform set, including platform read/send APIs, authorization and lifecycle. If adequate local coverage is possible, implement it locally; otherwise share the findings with Cloud-OGH for its cloud-backed capability. Coordinate the placement decision without duplicating research or implementing a separate chat backend. Test at least two sources and correct reply routing.
- Implement only the native client side of the versioned Cloud Services Interface (CSI) defined by Cloud-OGH: provider connection UI, secure native authorization callback, independent connections to multiple provider accounts, capability-driven controls and operations/events, safe credential handling and disconnection. Consume the shared contract; do not design a competing protocol or implement the provider. Keep provider failures isolated from local streaming.
- Demonstrate real video/audio multistreaming to multiple destinations and working builds on Android, Windows and Linux, with a narrated showcase of actual client behavior. Verify native permissions, encoded output, device behavior, errors, security and cleanup using [RTMP tests](https://github.com/AOSSIE-Org/Ogh/issues/16) and [cross-platform QA](https://github.com/AOSSIE-Org/Ogh/issues/29). Validate the client interface against Cloud-OGH's contract and, when available, its compatible reference service; reuse joint integration evidence rather than requiring a second cloud deployment or feature demonstration. Publish reproducible builds, tests and documentation.
- **Demonstration and user tutorials:** Publish user tutorials showing how to install and use the Android, Windows and Linux clients, configure capture, compose scenes, multistream and access local recordings. Include the native cloud connection controls where implemented; reuse shared integration footage instead of duplicating the cloud service tutorial. Link the videos in the project documentation and explain actual supported behavior, setup and limitations without exposing credentials or private data.

## Willing to learn the following tech stack

Kotlin, Compose Multiplatform, Android, native media capture and encoding, RTMP/RTMPS.


## Scope and constraints

All recordings and archives remain local. Local capture, composition, recording and direct streaming work without a cloud provider. Cloud research, contract design and provider implementation are outside this idea. Confirm the target submission repository before publication.

## Mentors

Rituraj ([@imxade](https://github.com/imxade)). Contact mentors only in the designated official Discord channels.


## Pre-evaluation

Contact mentors in the [official Discord server](https://discord.gg/5HkAwUjNR) and use the [GSoC 2027 evaluation post](https://discord.com/channels/1576086775686893618/1576595632062337115). Follow the [MVP submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235) and [proposal requirements](https://discord.com/channels/1576086775686893618/1576086775686893620/1576211760606617771).

**Required MVP submission:** Before the evaluation period begins, build a working MVP demonstrating the proposed work within this idea's scope; it need not be a finished production product. Submit its source and reproduction instructions by pull request to the designated project repository's `prototype-submission` branch, under `MVP/<GitHub username>/`. Include a working demonstration video link in the MVP README and proposal, and the final demo video in the final proposal. For deployable projects include a live demo URL and safe testing instructions, or agree on a suitable alternative with mentors. Follow the [MVP and video submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235). Complete as much of the agreed scope as feasible; do not reserve finished work for GSoC.

**Demonstration video:** Supply the Android APK and Windows/Linux executables as GitHub Actions artifacts. Record a clear, explained showcase of the three native clients in use, actual audio/video multistreaming, local capture/composition/recording and archives, and the native cloud-connection controls where available. Use shared integration evidence with Cloud-OGH rather than duplicating cloud-service implementation or deployment. Protect credentials and personal information. Share short progress videos in the project forum where useful.

Confirm the designated submission repository/branch and any additional project-specific assessment with mentors before submitting; do not submit to an unconfirmed upstream repository.
