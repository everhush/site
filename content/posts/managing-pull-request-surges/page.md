---
title: "An Approach to Managing Pull Request Surges"
description: "How we are experimenting with isolated contributor prototypes to keep contributions moving without overwhelming mentors."
date: "2026-12-21"
tags:
  - Open Source
  - GSoC
  - Contributions
---

Open-source projects can see a sudden increase in contributions around programs such as Google Summer of Code. That enthusiasm is welcome, but a growing queue of pull requests can be difficult for maintainers to keep up with, especially when mentors have full-time commitments of their own.

We have been experimenting with a different approach at Everhush: a separate prototype branch where each contributor can develop an implementation independently, in a directory named after their GitHub username. Eligible submissions are automatically merged into that isolated directory after predefined checks, without requiring a mentor to review every incremental change first.

## Why we are trying this

One problem is the volume of fragmented pull requests. A contributor might need several PRs to develop an idea, while multiple people may be exploring the same issue. Reviewing each intermediate change can consume time that mentors would rather spend discussing designs and evaluating complete approaches.

Keeping each contributor's work together gives mentors a more coherent prototype to review when they have time. It also allows contributors to continue improving their own work without waiting for earlier PRs to be reviewed or merged.

We also do not want issues to become exclusive reservations. Contributors are free to explore the same problem, try different solutions, or propose related features and extensions within a project's vision. Different approaches can develop in parallel, rather than one person holding up an issue for everyone else.

Because these prototypes live outside the primary branch, maintainers can later choose an implementation, combine ideas from several prototypes, or change direction as the project evolves. Contributors get a place for their eligible work to land, while the production codebase remains protected.

## Merging is not approval

This distinction matters: **an automatically merged prototype is a recorded submission, not an accepted implementation or a substitute for code review.**

The automatic checks establish eligibility and isolation, not technical quality. Mentors and maintainers still evaluate designs, code quality, security, and suitability before bringing anything into the primary or production branch. Not every prototype will be adopted.

Our aim is to make the *submission* process less synchronous, so that review and mentorship can happen at a manageable pace without blocking experimentation.

## An ongoing experiment

This idea grew out of discussions about prototypes with Bruno from AOSSIE. We have started using the approach across our project work, with multiple contributor prototypes already submitted. One example is the [Agent Platform prototype branch](https://github.com/everhush/AgentPlatform/tree/prototype-gsoc-2027/PROTOTYPE), where contributors' implementations are kept in separate directories.

We are still learning how well this approach works in practice. It will not eliminate the need for mentorship or careful reviews, and it may not suit every project. But we hope it can help reduce repetitive review work, preserve contributor independence, and make periods of high activity more manageable.

If it proves useful, we would be glad to see other open-source communities adapt the idea to their own workflows.
