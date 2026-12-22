---
title: "An Approach to PR Surges"
description: "Our experiment with contributor prototypes and a more flexible review process."
date: "2026-12-21"
updated: "2026-12-22"
# Photograph: Robert Noreiko on Unsplash (https://unsplash.com/photos/MtNi0mFmTV0)
image: "https://images.unsplash.com/photo-1718635753137-1cef790cbd44?auto=format&fit=crop&w=1440&h=810&q=80"
tags:
  - Open Source
  - GSoC
  - Contributions
---

Around programs like Google Summer of Code (GSoC), several contributors might pick up the same issue, each with a different idea of how to solve it. If everyone opens a series of pull requests (PRs), the review queue can grow quite quickly.

We wanted to handle that volume without discouraging people from contributing or expecting mentors to be available all the time. And just as importantly, we didn't want one person's approach to an issue to prevent someone else from exploring it.

## A place to experiment

At Everhush, we've been experimenting with a separate branch for prototypes. Each contributor works in a directory named after their GitHub username. Their PRs to this branch are automatically merged if they pass a set of predefined checks, including a check that their changes are confined to their own directory.

Contributors can still develop in their own forks, but we didn't want their work to remain there until a particular implementation was chosen. Merging eligible submissions into a shared branch keeps a record of their work in the project's own history without leaving PRs open until someone has time to review them.

Even if a prototype never makes it into the primary branch, the contribution remains part of the project and can be found and revisited by others.

```mermaid
flowchart TD
    accTitle: How prototype submissions are handled
    P[Contributor submits PR] --> C[Predefined checks]
    C -->|Pass| I[Merge into own directory]
    C -->|Fail| N[No automatic merge]
    I --> R[Mentor reviews when available]
```

Instead of going through several individual PRs from each contributor, mentors can look at their approach as a whole and give feedback when they have time. The review becomes asynchronous, and contributors can keep building, experimenting with features or improving earlier submissions without waiting for approval at each step.

## Different approaches to the same issue

Another reason for trying this is to avoid **issue monopolization** during prototyping. There is no need to reserve an issue for a single contributor or ask for it to be assigned before getting started.

Several people can work on the same problem independently. They can explore other issues or try out ideas of their own that fit the project, even while a mentor is reviewing an earlier version of their work.

It also gives us a better chance to see how different people approach the same problem, rather than settling on the first implementation. A prototype might turn out particularly well, or there might be useful ideas in several of them.

## What goes into the primary branch?

All of this happens outside the primary branch, without affecting the main codebase. We might build on one prototype, combine ideas from several, or take a different approach altogether.

An automatic merge into the prototype branch is **not an approval of the implementation**. Whatever makes its way into the primary branch still needs to go through the normal review process.

The idea grew out of discussions about prototypes with Bruno from AOSSIE. Some of the prototypes from contributors can be seen in our [Agent Platform repository](https://github.com/everhush/AgentPlatform/tree/prototype-gsoc-2027/PROTOTYPE).

We're still trying this out and hope it might be useful to other open-source communities dealing with a surge in contributions, particularly around GSoC.
