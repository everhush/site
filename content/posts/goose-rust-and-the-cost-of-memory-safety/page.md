---
draft: true
title: "Goose, Rust, and the Cost of Memory Safety"
description: "Can we get memory safety without a garbage collector, reference counting, or Rust's borrow checker? A closer look at the trade-offs."
date: "2026-11-20"
updated: "2026-12-22"
tags:
  - Languages
  - Systems
  - Rust
  - Goose
  - Kotlin
image: "https://images.unsplash.com/photo-1639322537231-2f206e06af84?auto=format&fit=crop&w=1440&h=810&q=80"
---

I've been thinking about what I would want from a programming language if I could use it for almost everything. A native desktop application, an Android or iOS app, a backend service, maybe even WebAssembly. Ideally, most of the code would stay in one language, including the parts that talk to operating-system APIs.

But the more interesting question turned out to be about memory.

I want memory safety without a tracing garbage collector. I don't want reference counts attached to everything either, or to have to allocate and free each object manually.

Rust gets remarkably close. Then I came across [Goose](https://aardappel.github.io/goose/docs/), which asks a different question: what if we changed where data lives so that much of the usual memory-management machinery wasn't necessary in the first place?

## Rust already manages memory automatically

There's a common misunderstanding that a language without garbage collection must make you call `malloc` and `free`. In ordinary safe Rust, values have owners. When an owned value goes out of scope without being moved elsewhere, Rust normally drops it. A `String` or `Vec` can allocate on the heap, and that allocation is released automatically when the owner is dropped.

Rust doesn't use reference counting by default, either. `Rc` and `Arc` are tools you opt into when shared ownership makes sense.

The friction, at least for me, is in the rules that enable this. A tree, graph, or cache may be easy to draw on paper but awkward to express with direct references in safe Rust. Arenas, indices, handles, interior mutability and reference-counted pointers are all possible solutions, but the shape of the code can start to reflect the ownership strategy as much as the problem itself.

I don't think that makes Rust badly designed. It makes me wonder whether a different memory model could remove some of that work.

## What Goose does differently

According to the [Goose language reference](https://aardappel.github.io/goose/docs/reference.html), a program uses the native call stack, static data and a compiler-determined number of data stacks. Growable values occupy those data stacks instead of a general-purpose heap.

A data stack is a region of reserved virtual address space with a pointer indicating its current top. Growing a value moves that pointer forward. Leaving its owning scope can rewind the pointer, making the storage reusable.

```mermaid
flowchart TD
    accTitle: A schematic view of data-stack allocation and reclamation
    A[Enter owning scope] --> B[Append data, advancing the top pointer]
    B --> C[Scope ends, rewind top pointer]
```

Imagine building a tree with a million nodes. If every node is allocated separately, creating and destroying the tree may involve a million small allocations and corresponding releases. If the nodes share a lifetime and occupy a suitable region, that storage can instead be reclaimed in bulk.

Goose builds that approach into the language rather than leaving it to an arena library. There are a few consequences I find particularly interesting.

### References can survive growth

A `Vec` in Rust may reallocate as it grows, so references into it cannot simply remain valid across arbitrary growth.

Goose's growable data-stack arrays keep their existing elements in place as they grow. Within the lifetime and usage rules the compiler allows, a reference into an eligible array remains valid even when more elements are appended. This is useful when you're building structures with links between elements.

### Nested values can stay inline

A Rust `Vec<String>` stores string headers in the vector's allocation, while nonempty strings typically have separate storage for their bytes.

Goose has variable-size values and container layouts that can keep nested data together. One way to picture the difference is an array of nonempty strings:

```mermaid
flowchart TD
    accTitle: Separate string allocations compared with inline string data
    subgraph R[Rust Vec of String]
      direction TB
      V["A, B, C headers"]
      V --> A[A bytes]
      V --> B[B bytes]
      V --> C[C bytes]
    end
    subgraph G[Goose inline layout]
      I["A len + bytes, B len + bytes, C len + bytes"]
    end
    R ~~~ G
```

*Conceptual layouts, not exact byte representations.*

Keeping data together can reduce allocations and indirections, and improve locality. Goose also supports relative references: a link can be represented by an offset rather than a full address, making certain data structures smaller and easier to relocate as a whole.

### Reclamation is tied to scope

For data owned by Goose, there is no general heap allocator, tracing collector, reference counting or per-object destructor walk. The compiler checks where values and references can live so that scope exit can reclaim data by rewinding the corresponding stack.

**Making memory reusable isn't necessarily the same as returning pages to the operating system.** And avoiding Rust-style borrowing doesn't mean avoiding lifetime rules altogether. Goose enforces a different set of properties.

## Where the simplicity gets expensive

The more I read, the clearer it became that Goose isn't giving away free performance. Its model depends on some important restrictions.

Storage must follow an order that allows the data stacks to be rewound safely. When object lifetimes don't fit neatly into nested scopes, Goose offers reusable pools. Those can help, but the programmer still has to decide where the pool lives and when its slots may be reused.

Goose documents a subtle consequence: a reference to a returned pool slot can later observe a different valid value placed in that slot. That's a logic bug, even if it doesn't corrupt memory. Memory safety and object identity are two different things.

Some restrictions show up in the way we design APIs, too:

- Runtime function pointers and escaping closures aren't part of the documented model. Goose uses compile-time function values and enum-based dispatch instead.
- A recursive function cannot keep growable local data live across its recursive call. It can receive a pool or builder from the caller.
- Variable-size elements laid out sequentially may need to be traversed rather than accessed by direct indexing, unless an index is maintained.

These restrictions aren't simply features waiting for someone to implement them. They follow from some of the assumptions that make the storage model work.

And automatically reclaiming storage doesn't automatically close a native library's file handle, GPU resource or callback registration. Rust's `Drop` mechanism is particularly useful for those kinds of resources.

## Can't Rust already do arena allocation?

Yes. Libraries such as [bumpalo](https://docs.rs/bumpalo/latest/bumpalo/) provide fast bump allocation and bulk reclamation in Rust. But I don't think that makes Goose's design redundant.

In Rust, an arena is one possible strategy within a more general ownership system. You choose an arena, work within its API, and reason about how references and mutation interact with the lifetime of that arena. Bulk reclamation also doesn't necessarily run each allocated value's `Drop` implementation.

Goose makes the data-stack model part of the language itself. The compiler can make guarantees about growth, placement and reference validity specifically for that model.

Rust's strength is that you can mix allocation strategies and support irregular object lifetimes. Goose's strength is making one particularly efficient approach feel like the default.

## What do the benchmarks show?

The Goose project has published comparisons with C++ and safe Rust across [16 benchmarks](https://aardappel.github.io/goose/bench/results.html).

Here are the reported aggregate results from its October 16, 2026 run, comparing clang-backed Goose with the best safe Rust rows at large input sizes:

| Measure | Reported result for Goose |
| --- | --- |
| Execution speed | **1.19×** the speed |
| Peak memory | **About 20% less** |

The results are geometric means across the suite. The reported peak-memory ratio of 1.25 in Goose's favor corresponds to roughly four-fifths of Rust's peak memory.

The numbers are interesting, but this is a project-maintained suite run on one machine, measuring whole-process time. Different variants can supply the aggregate speed and memory comparisons, and some individual benchmarks favor Rust. I wouldn't read the numbers as a guarantee for a particular application.

They do make a case for measuring the effect of data layout. Fewer allocations, fewer indirections and simpler reclamation can matter as much as the speed of any individual allocator.

## Coming back to cross-platform applications

My original question wasn't only about memory. It was also about building applications across platforms without constantly switching languages.

Kotlin makes an excellent case for that goal. Kotlin Multiplatform can share substantial code across Android, iOS, desktop and web. Kotlin/Native offers Apple framework and C interoperability, while Compose Multiplatform provides a shared UI approach.

But [Kotlin/Native uses a tracing garbage collector](https://kotlinlang.org/docs/native-memory-manager.html). Compose's usual desktop target runs on the JVM, and Kotlin/Wasm relies on WasmGC. There's nothing inherently wrong with any of that. It just doesn't fit the particular memory model I started looking for.

### Native APIs

Compiling to native machine code doesn't guarantee that a language is convenient for writing native applications. Android, Apple's frameworks and Windows expose very different APIs.

Goose supports C interoperability, with a C-emitting build backend and an in-process TinyCC backend. Its documentation also notes that callbacks and variadic C functions can require adapters. Calling into a native library is different from having complete, ergonomic bindings to all of a platform's services.

Rust has a much broader collection of native bindings and frameworks. [Dioxus](https://github.com/DioxusLabs/dioxus), for instance, lets you share Rust UI and application code across desktop, mobile and the web. It typically uses WebViews for desktop and mobile, with experimental alternatives for native rendering. Particular platform services can still require some platform-specific code.

I would aim for most application code to stay in one language, rather than expect to eliminate every cross-language boundary.

### WebAssembly

Goose's [WebAssembly design note](https://aardappel.github.io/goose/docs/design/wasm.html) describes a proposal, not an implemented target.

On a native 64-bit machine, Goose can reserve separate virtual address ranges for its data stacks and grow them without moving their bases. WebAssembly's linear memory doesn't offer the same arrangement of independent reserved regions and guard gaps.

The proposal explores fixed partitions and relocatable stacks, which come with their own runtime checks or changes to reference representation. That's a challenge created by the memory model itself rather than just a missing compiler backend.

Rust already has established WebAssembly targets that don't introduce a tracing collector as part of Rust's ownership model. This is one of the reasons I wouldn't choose Goose for my original goal of building software across all of those platforms today.

## What would I choose?

Goose isn't the only attempt to explore alternatives to both a tracing collector and Rust-style borrowing. [Vale](https://github.com/ValeLang/Vale) experimented with generational references, introducing a different kind of runtime check. The project is now archived, and its successor, Valen, explores a different approach.

I haven't found a language that offers all of Goose's storage-layout benefits, unrestricted object lifetimes and the flexibility of a general-purpose systems language. That doesn't make such a language impossible, but it suggests that some of these restrictions really are part of the price of the approach.

For building a broad range of native, mobile, backend and WebAssembly applications today, I'd choose Rust. Its memory model doesn't restrict me to one storage strategy, and its ecosystem and platform support make that choice easier.

Goose, on the other hand, is the memory-management experiment I'd most like to study further. I want to spend less time thinking about how storage is reclaimed without hiding a collector or a counter behind the scenes. The fact that Goose gets this close, and that it has to make such interesting trade-offs to get there, is what makes it worth exploring.

## Further reading

- [Goose language documentation and specification](https://aardappel.github.io/goose/docs/)
- [Goose benchmark summary and methodology](https://aardappel.github.io/goose/bench/summary.html)
- [Goose WebAssembly design proposal](https://aardappel.github.io/goose/docs/design/wasm.html)
- [Rust ownership model](https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html)
- [Rust target platform support](https://doc.rust-lang.org/rustc/platform-support.html)
- [Kotlin Multiplatform target support](https://kotlinlang.org/docs/multiplatform/supported-platforms.html)
