---
title: "DOC: General-purpose Dependency-Oriented Computation"
description: "A general-purpose computational model and programming language that uses dependencies to guide parallel execution and efficient recomputation."
updated: 2026-12-15
draft: false
placeholder: false
tags: [Research]
---

**Project length:** 350 hours (large)

**[Important: Read every message in the official rules channel before contacting mentors, beginning a prototype or preparing a proposal.](https://discord.com/channels/1576086775686893618/1576086775686893620)** Follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Description

[DOC](https://github.com/everhush/DOC) is a general-purpose computational model and programming language that allows developers to express how computations depend on one another rather than manually managing their execution.

By understanding these dependencies, DOC can execute independent computations in parallel, reuse existing results and selectively recompute affected values when inputs change. Its long-term vision is to make efficient computation across CPUs, GPUs and distributed systems more accessible. This idea extends the existing language, compiler and runtime to make programming with DOC more natural, efficient and reliable.

## Expected outcomes and deliverables

Agree on feasible milestones and scope changes with mentors.

- **Pure DOC runtime:** Convert portable value/region lifetime, reactive epoch, recurrence, cancellation, placement and GPU retirement algorithms in `runtime-doc/` into DOC. Keep C/WGSL as generated targets and retain only justified native ABI/OS/driver primitives; preserve the frozen Rust oracle.
- **Frontend and graph representation:** Explore natural DOC syntax with sound automatic dependency inference from expressions, functions, conditions and collections. Consolidate existing typed graph and expression representations into a canonical, hardware-independent graph intermediate representation (IR) before native lowering. Represent runtime-sized families, recurrence, stable identities, validated graph-version transitions and effect boundaries without unnecessarily materializing graphs. Demonstrate equivalent explicit and inferred programs; prefer extending DOC itself over a separate language, interpreter or runtime. See [issue #35](https://github.com/everhush/DOC/issues/35).
- **Scheduling and performance:** Improve automatic CPU/GPU placement and useful parallelism while reducing scheduling, synchronization, allocation, transfer and dispatch overhead. Measure end-to-end latency, throughput, scaling efficiency and memory against comparable baselines. Retain only changes with measured benefits that justify their complexity. See [issue #34](https://github.com/everhush/DOC/issues/34).
- **Language and model extensions:** Close remaining general-purpose and native-system gaps. Define admitted cyclic/fixed-point semantics, strengthen semantic-key/equality-cutoff evidence and mechanize finite stabilization and extension proofs.
- **Resource and effect guarantees:** Specify/enforce retention and resource bounds, cancellation and recovery from external-effect crash ambiguity. Preserve dependency-informed reclamation without tracing GC or reference counting.
- **Broader execution evidence:** Extend tests to many-core CPUs and additional accelerators; qualify distributed authority, consensus and partition recovery only within sound admitted profiles. Do not imply existing bounded TCP evidence proves general distributed execution.
- **Release qualification:** Re-run existing self-reproduction, differential, failure, real application and physical-GPU suites against the converted exact revision; add new-capability tests, reproducible benchmarks and release documentation. Do not recreate completed compiler, games or reference runtime.
- **Demonstration and user tutorials:** Publish technical demonstrations and tutorials showing how another developer builds or obtains the qualified DOC toolchain, runs example programs using the delivered language/runtime features, and reproduces relevant correctness and performance checks. Clearly explain supported execution profiles. Link the videos in the project documentation and explain actual supported behavior, setup and limitations without exposing credentials or private data.

## Willing to work with the following tech stack

DOC, Rust (reference implementation), C and WGSL (compilation targets), WebGPU.

## Scope and constraints

Work in the canonical `runtime-doc/` implementation. Reuse the existing compiler, typed IR and runtime infrastructure; preserve the frozen reference and qualified behavior. Select feasible, mentor-agreed deliverables within the 350-hour project, with research extensions scoped to demonstrable results. Do not introduce a parallel runtime, redundant IR or speculative optimization framework, or claim unrestricted GPU or distributed support.

## Mentors

| Discord server name | GitHub ID |
| --- | --- |
| TODO | TODO |

Contact mentors only in the designated official Discord channels.

## Pre-evaluation

**Academic or research qualification:** Applicants must hold a master's degree in a relevant field, be pursuing master's-level or doctoral study in a relevant field, or have conducted or be actively participating in relevant research in at least one area: theory of computation, parallel computation, GPU computing/GPGPU, GPU kernel programming or shader-based GPU computation (e.g. WebGL). Practical understanding and this qualification are assessed separately.

Join the [official Discord server](https://discord.gg/5HkAwUjNR) and open the project's forum. Read the [pinned project evaluation post](https://discord.com/channels/1576086775686893618/1576680700529348618) for the complete assessment and submission instructions. Use the project's discussion post for questions and submissions; follow the [submission instructions](https://discord.com/channels/1576086775686893618/1577000795696799784).

**Prototype submission destination:** [DOC prototype directory](https://github.com/everhush/DOC/tree/prototype-gsoc-2027/PROTOTYPE). Submit one consolidated prototype covering the project scope; start its PR title with `[PROTOTYPE]`.
