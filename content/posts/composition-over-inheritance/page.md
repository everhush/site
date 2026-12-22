---
title: "Why Composition Over Inheritance?"
description: "Why I prefer composing behavior to building deep class hierarchies."
date: "2024-10-19"
updated: "2026-12-22"
tags:
  - CS
  - OOP
  - Paradigms
image: "https://images.unsplash.com/photo-1554306274-f23873d9a26c?auto=format&fit=crop&w=1440&h=810&q=80"
---

*By Rituraj Basak. Originally published on my personal blog on October 19, 2024, and revised for Everhush.*

When I first started thinking about how classes should relate to one another, inheritance felt like the natural choice. A dog is a mammal, a poodle is a dog, and so on. Why not organize the code the same way?

The problem starts when we use the same hierarchy to decide where all of an object's behavior should live. The way things are classified in the real world isn't necessarily the most useful way to organize the things they do.

## Where inheritance gets tricky

Consider a simple animal hierarchy.

```mermaid
flowchart TD
    accTitle: An animal inheritance hierarchy
    A[Animal] --> B[Mammal]
    B --> C[Dog]
    C --> D[Poodle]
```

Here, the arrows go from a base class to its derived class. A poodle inherits behavior from every class above it. That's convenient when the shared behavior really belongs in those classes.

But imagine we add a method for feeding animals. The subclasses start overriding it for different diets, and some depend on details of the original implementation. A change to feeding in the base class might now have consequences in places we weren't expecting.

It reminds me a little of the game of telephone, where a message is passed through a chain of people. The message doesn't necessarily change, but the more people in the chain who can reinterpret it, the harder it is to know what reaches the other end.

This is what makes deep implementation inheritance tricky. Each class may depend on decisions made somewhere higher up the hierarchy. Changing those decisions requires understanding the subclasses as well.

## What if behavior belongs in its own component?

Instead of deciding that a dog inherits a particular way of eating, we can give the dog a feeding behavior. That behavior can be shared with another animal, or changed without creating another subclass.

```mermaid
flowchart TD
    accTitle: A dog composed of independently replaceable behaviors
    D[Dog] --> F[Feeding behavior]
    D --> M[Movement behavior]
    F -. Possible implementation .-> S[Regular diet]
    F -. Possible implementation .-> T[Special diet]
```

Think of it like assembling something with LEGO. We can select pieces that fit together without needing a new kind of brick for every possible combination.

Here's a small example in Python:

```python
class RegularDiet:
    def food(self):
        return "Regular meal"


class SpecialDiet:
    def food(self):
        return "Special meal"


class Dog:
    def __init__(self, name, diet):
        self.name = name
        self.diet = diet

    def eat(self):
        return self.diet.food()


dog = Dog("Rex", RegularDiet())
dog.diet = SpecialDiet()
print(dog.eat())  # Special meal
```

The dog delegates feeding to its diet. Both implementations provide the same behavior that the dog needs, so we can switch between them without changing the dog class. We can also test each diet separately.

The interesting part of composition isn't just that it lets us swap things out. **It makes dependencies visible.** Rather than implicitly inheriting everything from a parent, we decide what a component needs and what it should know about each of its dependencies.

Of course, composition doesn't make components completely independent. If we change the diet's contract, the dog may have to change too. A small, stable interface is what makes the arrangement useful.

## Does that mean inheritance is always wrong?

Not really. If several types share a genuine contract and can be used interchangeably without violating that contract, subtyping makes sense. A dog can still be an animal, while its feeding behavior is composed separately.

Some frameworks also rely on subclassing as their intended extension point. In those cases, inheritance may be the simpler solution. The difficulty is treating inheritance as the default way to reuse implementation, especially when behavior cuts across several different types.

I prefer to start with composition and introduce inheritance where it expresses a relationship I actually need. That's the part I find useful about the advice to favor composition over inheritance. It encourages us to think about how our pieces fit together, rather than fitting every new piece into an existing hierarchy.
