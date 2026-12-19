---
title: "OGH: Local-first Live Streaming for Mobile and Desktop"
description: "Extend the existing Android streaming application to Windows and Linux with native capture, scene composition, multistreaming, local recordings and cloud capability integration."
updated: 2026-12-19
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Description

[OGH](https://github.com/AOSSIE-Org/Ogh) is a local-first Android live-streaming application with direct multistreaming. Extend it into a mobile and desktop live-production tool that gives streamers flexible control over capture, scenes, audio and recordings while supporting optional cloud capabilities through Cloud-OGH.

## Expected outcomes and deliverables

- Bring OGH to [Windows](https://github.com/AOSSIE-Org/Ogh/issues/20) and [Linux Wayland](https://github.com/AOSSIE-Org/Ogh/issues/21) alongside Android, with native capture and direct multistreaming.
- Advance local live production with scenes, source composition, transitions, audio mixing and a local recording library, with attention to low-end devices.
- Research and deliver the native [unified chat experience](https://github.com/AOSSIE-Org/Ogh/issues/26) and integrate the shared CSI contract with [Cloud-OGH](https://github.com/everhush/cloud-ogh).
- Demonstrate real multi-platform streaming and supported cloud features, with reproducible builds, tests and user tutorials.

See the [local and desktop implementation issues](https://github.com/AOSSIE-Org/Ogh/issues) and [cloud integration #25](https://github.com/AOSSIE-Org/Ogh/issues/25) for detailed requirements.

## Willing to work with the following tech stack

Kotlin, Compose Multiplatform, Android, native media capture and encoding, RTMP/RTMPS.

## Mentors

| Discord server name | GitHub ID |
| --- | --- |
| Rituraj | [imxade](https://github.com/imxade) |
| Pinjinx | [PinJinx](https://github.com/PinJinx) |

## Pre-evaluation

Join the [official Discord server](https://discord.gg/5HkAwUjNR) and open the project's forum. Read the [pinned project evaluation post](https://discord.com/channels/1576086775686893618/1576595632062337115) for the complete assessment and submission instructions. Use the project's discussion post for questions and submissions; follow the [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784).

**Prototype submission destination:** [OGH prototype directory](https://github.com/AOSSIE-Org/Ogh/tree/prototype-gsoc-2027/PROTOTYPE). Submit native client work here and coordinate integration evidence with Cloud-OGH. Submit one consolidated prototype covering the project scope; start its PR title with `[PROTOTYPE]`.
