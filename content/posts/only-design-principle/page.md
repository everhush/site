---
title: "Only Design Principle to Rule Them All"
description: "A way of looking at familiar software design principles through independence and composition."
date: "2024-10-30"
updated: "2026-12-22"
tags:
  - Tech
  - Development
  - Software
  - Design
# Photograph: Sasun Bughdaryan on Unsplash (https://unsplash.com/photos/Ntw4aEB9P5c)
image: "https://images.unsplash.com/photo-1772096167496-a5970fcd9ae8?auto=format&fit=crop&w=1440&h=810&q=80"
---

*By Rituraj Basak. Originally published on [my personal blog](https://riturajbasak.vercel.app/posts/only-design-principle) and revised for Everhush.*

There are a lot of principles that tell us how to design software. SOLID, DRY, KISS, and quite a few others. Most of them offer something useful, but I keep coming back to two ideas that seem to explain a large part of what they're trying to achieve: **independence and composition**.

Imagine a codebase as a graph of components. A few connections between them are necessary, but when every component knows about the internals of several others, changing one thing can mean understanding almost the entire graph. I like to think of good modular design as taking that graph and making its connections easier to reason about.

A tree is a useful mental picture. You can replace a branch along with the smaller branches that belong to it. A real codebase doesn't have to form a tree, but the idea of being able to replace a part without disturbing everything around it is appealing.

## Independence and composition

Independence is about treating a component as a black box. The rest of the system should know what it can ask the component to do, without needing to know how it does it. The internal details can then change as long as the component continues to satisfy its contract.

That's closely related to [information hiding](https://doi.org/10.1145/361598.361623), an idea that has been part of software design since the work of David Parnas in the 1970s.

Imagine a small application with a user module and a content module. The content module needs to know who wrote an article, but it doesn't need to know how the user module stores passwords or manages its database. Both can expose the information the application needs without exposing everything else.

```mermaid
flowchart TD
    accTitle: Application composed of modules with distinct responsibilities
    A[Application] --> U[User module API]
    A --> C[Content module API]
    U --> UI[User implementation]
    C --> CI[Content implementation]
```

Of course, two modules with a contract between them are still dependent on that contract. The aim isn't zero coupling. It's to keep dependencies explicit and avoid coupling internal decisions that don't need to be shared.

Composition is the other half of this. We combine these pieces to build something useful, while the pieces remain focused on their own responsibilities. A logging component, for example, can be used by several different applications without needing to understand the applications themselves.

## Looking at familiar design principles

I find it easier to remember some of the familiar principles by looking at what they ask of those components.

Take DRY, or Don't Repeat Yourself. A well-defined piece of shared knowledge can live in one place and be composed into different parts of a system. That doesn't mean every pair of similar functions should share an abstraction. If the functions represent different decisions that may change independently, forcing them together can introduce a dependency we didn't need.

KISS, or Keep It Simple, is another interesting one. Small components can make a larger system easier to understand, but unnecessary layers can do the opposite. The number of components matters less than whether the boundaries actually help.

The same perspective applies to much of SOLID:

| Principle | How I think about it |
| --- | --- |
| Single Responsibility | Keep decisions that change for the same reason together. |
| Open/Closed | Design useful extension points so new behavior doesn't always require rewriting existing code. |
| Liskov Substitution | Make sure replacement implementations honor the behavioral contract of the original abstraction. |
| Interface Segregation | Expose only the operations a particular client needs. |
| Dependency Inversion | Let higher-level policy depend on suitable abstractions instead of concrete implementation details. |

These principles aren't identical, and independence and composition don't automatically satisfy them. In particular, the ability to replace a component depends on what it promises, not simply on the existence of an interface.

## What about deployment?

A modular monolith can contain several independent modules even though they run in the same process. A microservice architecture places some of those boundaries between separately deployed processes.

```mermaid
flowchart TD
    accTitle: A modular monolith and separately deployed services
    subgraph M[Modular monolith]
      direction LR
      U[Users] -->|Call| C[Content]
    end
    subgraph S[Separate services]
      direction LR
      US[Users] -->|API| CS[Content]
    end
    M ~~~ S
```

In a monolith, we might interact through a function call. In a distributed system, the interaction may go through an API or a message. The latter lets teams deploy services separately, but it also means accounting for network failures, latency and consistency.

A good module boundary can make it easier to extract a service later, though splitting a shared database or a coupled workflow can still involve substantial work. It isn't necessary to distribute a system just to make its parts modular.

The same applies to data. A module that owns its data should provide a defined way for other modules to access it. Whether that data needs a separate database server depends on the application. An embedded database can be perfectly reasonable, especially for a local-first product.

## Direction matters as well

[Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) is another way to look at the boundaries in a codebase. Its dependency rule puts higher-level business policies at the center, with source-code dependencies pointing inward. The core shouldn't have to know about the web framework or database used around it.

```mermaid
flowchart TD
    accTitle: Source code dependencies point toward the business rules
    F[Frameworks and drivers] --> A[Interface adapters]
    A --> U[Use cases]
    U --> D[Domain rules]
```

Hexagonal and Onion Architecture approach related problems with different terminology and arrangements. The common idea I find useful is that we can change details on the outside without having to rewrite the decisions at the core.

A good design isn't necessarily the one with the fewest connections. It's the one where we can understand why those connections exist and what is likely to change if we touch them.

I find the tree analogy helpful for that. Maybe we could follow the tradition of giving every design idea a name and call it the Tree Architecture? I'm not quite proposing another architecture, though. It's just a way of thinking about the boundaries we choose.
