---
draft: true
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

When I look at software design principles, I often wonder how many of them come back to the same basic idea. I keep returning to two concepts that have long been central to modular design: **independence and composition**.

Imagine a codebase as a graph of components. Every connection tells us something about what one component needs from another. When those connections involve too many internal details, even a small change can lead us through much of the codebase.

A tree is a useful mental picture. If a branch represents a part of the system, it would be nice to replace that branch, along with the smaller branches that belong to it, without disturbing the rest of the tree. Real software doesn't have to form a tree. Components can be shared, and a graph can have several paths between them. What interests me is whether we can keep the consequences of a change reasonably local.

## Independence and composition

Independence is about treating a component as a black box. The rest of the system should know what it can ask the component to do, without needing to know how it does it. That makes it possible to change the internal details while keeping the same external contract.

This is closely related to [information hiding](https://doi.org/10.1145/361598.361623), described by David Parnas in 1972. A useful boundary isolates decisions that are likely to change. Related decisions and responsibilities can remain together inside the component, rather than being scattered across the system.

Imagine a small application with a user module and a content module. The content module needs to know who wrote an article, but it doesn't need to know how the user module stores passwords or manages its database. Each module exposes the operations the application needs without exposing everything else.

```mermaid
flowchart TD
    accTitle: Application composed of modules with distinct responsibilities
    A[Application] --> U[User module API]
    A --> C[Content module API]
    U --> UI[User implementation]
    C --> CI[Content implementation]
```

Of course, two modules that communicate are still dependent on their contract. Independence isn't about eliminating dependencies altogether. It's about limiting what components need to know about one another and keeping related concerns together.

Composition is the other half of this. We combine those pieces to make something useful. A logging component, for instance, might be used in several applications without needing to understand the internal workings of any of them.

The two ideas complement each other. A component that's easy to use but difficult to change is only partly useful. A component that's entirely isolated but can't be combined with anything is unlikely to help us build a system.

## How familiar principles fit in

Looking at software through this lens helps me understand some of the more familiar design principles.

Take DRY, or Don't Repeat Yourself. If several parts of a system depend on the same piece of knowledge, it can be useful to represent it once and compose it where needed. But two functions that happen to look alike may embody decisions that will change independently. Combining them too soon can create a dependency we didn't need.

That also brings KISS to mind. A design can become simpler when we separate concerns, but adding abstractions and layers everywhere can make it more complicated instead.

There are connections to SOLID as well. The Single Responsibility Principle encourages us to group responsibilities that change together, and the Open/Closed Principle helps us think about where new behavior can be added without repeatedly modifying existing code. Both fit naturally with modular design.

Not every principle follows from independence and composition, though. Liskov Substitution, for example, is specifically about the behavioral guarantees of subtypes. Two components can expose the same interface and still behave differently in ways that break their callers. Their substitutability needs to be considered on its own. The Interface Segregation and Dependency Inversion principles also address more specific questions about the boundaries we choose and the direction of our dependencies.

I find these principles useful in their own right. Rather than trying to reduce all of them to one rule, I prefer to use independence and composition as a starting point for thinking about a design.

## What about deployment?

A modular monolith can contain several independent modules even though they run in the same process. A microservice architecture places some of those boundaries between separately deployed services.

```mermaid
flowchart TD
    accTitle: A modular monolith compared with separately deployed services
    subgraph M[Single deployment]
      direction LR
      U[Users module] -->|Call| C[Content module]
    end
    subgraph S[Separate deployments]
      direction LR
      US[Users service] -->|API| CS[Content service]
    end
    M ~~~ S
```

In a monolith, the interaction might be a function call. In a distributed system, it may use an API or a message. The latter allows services to be deployed separately, but also introduces network failures, latency and consistency considerations.

A good module boundary can make it easier to extract a service later, though splitting a shared database or a coupled workflow can still involve substantial work. There's no need to distribute a system just to make its parts modular.

The same applies to data. A module that owns its data should provide a defined way for other modules to access it. Whether it needs a separate database server depends on the application. An embedded database can be perfectly reasonable, especially for a local-first product.

## Direction matters as well

[Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) is another way to think about the boundaries in a codebase. Its dependency rule puts business policies toward the center and implementation details toward the outside.

![Clean Architecture concentric layers, with source-code dependencies pointing inward from frameworks through adapters and use cases to entities](https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Clean_Architecture_core.svg/960px-Clean_Architecture_core.svg.png)

*Clean Architecture layers. [Illustration on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Clean_Architecture_core.svg), CC0. See [Robert C. Martin's original diagram](https://blog.cleancoder.com/uncle-bob/images/2012-08-13-the-clean-architecture/CleanArchitecture.jpg) for the full example.*

The arrows represent source-code dependencies, not necessarily the direction in which a request travels at runtime. The core shouldn't need to know about the web framework or database surrounding it. Changing those details should not, by itself, require changes to the business rules.

Hexagonal and Onion Architecture approach related problems with different terminology and arrangements. I find the idea of protecting decisions at the core particularly useful.

A good design isn't necessarily the one with the fewest connections. It's one where we can understand why the connections exist and what may change if we touch them.

I still find the tree analogy helpful for that. Maybe we could follow the tradition of naming every design idea and call it the Tree Architecture? I'm not quite proposing another architecture, though. It's just a way of thinking about the boundaries we choose.
