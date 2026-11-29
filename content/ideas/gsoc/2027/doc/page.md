---
title: "DOC: General-purpose Dependency-Oriented Computation"
description: "DOC is a typed, general-purpose dependency-oriented programming language and native compiler. Its existing implementation supports demand-driven incremental computation, parallel CPU execution, automatic placement of supported GPU work, native system interfaces and self-hosting compilation to native executables. The frozen Rust oracle, self-reproducing native compiler, collector-free/reference-counting-free lifetime design, 2D/3D demonstrations and bounded physical-GPU benchmarks are existing qualified foundations; portable runtime algorithms still need to be converted from handwritten C to DOC. The goal is a simpler, faster and more capable production language with verifiable semantics."
updated: 2026-11-29
draft: false
placeholder: false
---

**Project length:** 350 hours (large)

> **Important: Read all rules first.** Before contacting mentors, beginning an MVP or preparing a proposal, read every message in the [official rules channel](https://discord.com/channels/1576086775686893618/1576086775686893620) and follow all applicable rules. If you are not a server member, [join the official Discord server](https://discord.gg/5HkAwUjNR) first.

## Description

[DOC](https://github.com/everhush/DOC) is a typed, general-purpose dependency-oriented programming language and native compiler. Its existing implementation supports demand-driven incremental computation, parallel CPU execution, automatic placement of supported GPU work, native system interfaces and self-hosting compilation to native executables. The frozen Rust oracle, self-reproducing native compiler, collector-free/reference-counting-free lifetime design, 2D/3D demonstrations and bounded physical-GPU benchmarks are existing qualified foundations; portable runtime algorithms still need to be converted from handwritten C to DOC. The goal is a simpler, faster and more capable production language with verifiable semantics.

## Expected outcomes and deliverables

- **Pure DOC runtime:** Convert portable value/region lifetime, reactive epoch, recurrence, cancellation, placement and GPU retirement algorithms in `runtime-doc/` into DOC. Keep C/WGSL as generated targets and retain only justified native ABI/OS/driver primitives; preserve the frozen Rust oracle.
- **Scheduling and performance:** Optimize existing demand-driven incremental recomputation and automatic CPU/GPU placement. Measure latency, throughput, scaling efficiency, memory and scheduler overhead against the accepted baseline and appropriate comparisons; simplify only with evidence.
- **Language and model extensions:** Close remaining general-purpose and native-system gaps. Define admitted cyclic/fixed-point semantics, strengthen semantic-key/equality-cutoff evidence and mechanize finite stabilization and extension proofs.
- **Resource and effect guarantees:** Specify/enforce retention and resource bounds, cancellation and recovery from external-effect crash ambiguity. Preserve dependency-informed reclamation without tracing GC or reference counting.
- **Broader execution evidence:** Extend tests to many-core CPUs and additional accelerators; qualify distributed authority, consensus and partition recovery only within sound admitted profiles. Do not imply existing bounded TCP evidence proves general distributed execution.
- **Release qualification:** Re-run existing self-reproduction, differential, failure, real application and physical-GPU suites against the converted exact revision; add new-capability tests, reproducible benchmarks and release documentation. Do not recreate completed compiler, games or reference runtime.
- **Demonstration and user tutorials:** Publish technical demonstrations and tutorials showing how another developer builds or obtains the qualified DOC toolchain, runs example programs using the delivered language/runtime features, and reproduces relevant correctness and performance checks. Clearly explain supported execution profiles. Link the videos in the project documentation and explain actual supported behavior, setup and limitations without exposing credentials or private data.

## Willing to learn the following tech stack

DOC, Rust (reference implementation), C and WGSL (compilation targets), WebGPU.


## Scope and constraints

Work in the canonical runtime-doc implementation. Do not recreate the existing compiler, reference runtime or previously qualified features; do not claim unrestricted GPU or distributed support. Extend and validate within a feasible scope. No parallel runtime.

## Mentors

Rituraj ([@imxade](https://github.com/imxade)). Contact mentors only in the designated official Discord channels.


## Pre-evaluation

Applicants must hold a master's degree, be pursuing master's-level study, or have research experience in at least one relevant area: theory of computation, parallel computation, GPU computing/GPGPU, GPU kernel programming or shader-based GPU computation (e.g. WebGL). Practical understanding is assessed separately.

Contact mentors in the [official Discord server](https://discord.gg/5HkAwUjNR) for the pre-evaluation assessment or assigned task. Follow the [MVP submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235) and [proposal requirements](https://discord.com/channels/1576086775686893618/1576086775686893620/1576211760606617771). [MVP submission directory](https://github.com/everhush/DOC/tree/prototype-submission/MVP).

**Required MVP submission:** Before the evaluation period begins, build a working MVP demonstrating the proposed work within this idea's scope; it need not be a finished production product. Submit its source and reproduction instructions by pull request to the designated project repository's `prototype-submission` branch, under `MVP/<GitHub username>/`. Include a working demonstration video link in the MVP README and proposal, and the final demo video in the final proposal. For deployable projects include a live demo URL and safe testing instructions, or agree on a suitable alternative with mentors. Follow the [MVP and video submission rules](https://discord.com/channels/1576086775686893618/1576086775686893620/1576202533351727235). Complete as much of the agreed scope as feasible; do not reserve finished work for GSoC.

**Demonstration video:** Demonstrate the proposed DOC extension, optimization or research prototype using executable DOC programs, reproducible tests, benchmarks or correctness evidence as appropriate. Show actual results and the existing baseline rather than recreating the compiler. Agree on the assessment scope with mentors. Protect credentials and personal information. Share short progress videos in the project forum where useful. The existing academic/research qualification above remains applicable.
