---
title: "An Approach to PR Surges"
description: "Our experiment with contributor prototypes and a more flexible review process."
date: "2026-12-21"
# Photograph: Robert Noreiko on Unsplash (https://unsplash.com/photos/MtNi0mFmTV0)
image: "https://images.unsplash.com/photo-1718635753137-1cef790cbd44?auto=format&fit=crop&w=1440&h=810&q=80"
tags:
  - Open Source
  - GSoC
  - Contributions
---

Around programs like Google Summer of Code (GSoC), several contributors might pick up the same issue, each with a different idea of how to solve it. If everyone opens a series of pull requests (PRs), the review queue can grow quite quickly. We wanted to handle that volume of PRs without discouraging people from contributing or expecting mentors to be available all the time.

At Everhush, we've been experimenting with a separate branch for prototypes. Each contributor works in a directory named after their GitHub username. Their PRs to this branch are automatically merged if they pass a set of predefined checks, including a check that their changes are confined to their own directory. This keeps a record of each submission without leaving every eligible PR open until someone has time to review it.

Instead of reviewing several individual PRs from each contributor, mentors can look at their approach as a whole and give feedback when they have time. Reviews can happen asynchronously, around the other commitments mentors already have. Contributors can keep building on their prototypes, experimenting with new features or improving earlier submissions without having to wait for approval at each step.

It also helps us avoid **issue monopolization** during prototyping. There is no need to reserve an issue for a single contributor or ask for it to be assigned before getting started. Several people can work on the same problem independently, and each is free to explore other issues or try out ideas of their own that fit the project. We get to see different ways of solving a problem rather than settling on a single approach early on.

Since all of this happens outside the primary branch, we can explore different implementations without affecting the main codebase. We might build on one prototype, combine ideas from several, or take a different approach altogether. Whatever makes its way into the primary branch still needs to be reviewed. An automatic merge into the prototype branch is **not an approval of the implementation**.

The idea grew out of discussions about prototypes with Bruno from AOSSIE. Several contributors have already submitted their own prototypes, some of which can be seen in our [Agent Platform repository](https://github.com/everhush/AgentPlatform/tree/prototype-gsoc-2027/PROTOTYPE).

We're still trying this out and hope that it might be useful to other open-source communities dealing with a surge in contributions, particularly around GSoC.
