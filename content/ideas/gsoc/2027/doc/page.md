---
title: "DOC: General-purpose Dependency-Oriented Computation"
description: "Extend DOC with a more natural programming frontend, typed dependency-graph lowering, DOC-authored runtime algorithms, efficient CPU/GPU execution and stronger correctness guarantees."
updated: 2026-12-19
draft: false
placeholder: false
tags: [Research]
---

**Project length:** 350 hours (large)

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Description

[DOC](https://github.com/everhush/DOC) is a typed dependency-oriented programming language, computational model and native compiler. Its dependency graph enables implicit parallelism, reactive incremental computation, demand-driven evaluation and result reuse, with eligible work distributed automatically across CPU and GPU resources. Advance DOC's programming model, runtime and execution efficiency while strengthening its semantic and empirical foundations.

## Expected outcomes and deliverables

- Advance the [DOC-authored runtime](https://github.com/everhush/DOC/issues/26) and explore [natural syntax, dependency inference and graph representation](https://github.com/everhush/DOC/issues/35).
- Improve [automatic scheduling and scaling efficiency](https://github.com/everhush/DOC/issues/34) across supported CPU/GPU execution profiles.
- Explore language semantics, correctness proofs, resource guarantees and external-effect recovery.
- Extend empirical evidence for many-core, accelerator and appropriately qualified distributed execution.
- Publish reproducible programs, correctness and performance evidence, toolchain demonstrations and developer tutorials.

See the [research and implementation issues](https://github.com/everhush/DOC/issues) for technical boundaries and qualification criteria.

## Willing to work with the following tech stack

DOC, Rust (reference implementation), C and WGSL (compilation targets), WebGPU.

## Mentors

| Discord server name | GitHub ID |
| --- | --- |
| TODO | TODO |

## Pre-evaluation

**Academic or research qualification:** Applicants must hold a master's degree in a relevant field, be pursuing master's-level or doctoral study in a relevant field, or have conducted or be actively participating in relevant research in at least one area: theory of computation, parallel computation, GPU computing/GPGPU, GPU kernel programming or shader-based GPU computation (e.g. WebGL). Practical understanding and this qualification are assessed separately.

Join the [official Discord server](https://discord.gg/5HkAwUjNR) and open the project's forum. Read the [pinned project evaluation post](https://discord.com/channels/1576086775686893618/1576680700529348618) for the complete assessment and submission instructions. Use the project's discussion post for questions and submissions; follow the [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784).

**Prototype submission destination:** [DOC prototype directory](https://github.com/everhush/DOC/tree/prototype-gsoc-2027/PROTOTYPE). Submit one consolidated prototype covering the project scope; start its PR title with `[PROTOTYPE]`.
