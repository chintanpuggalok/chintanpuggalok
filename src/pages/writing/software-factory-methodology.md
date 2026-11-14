---
layout: ../../layouts/ArticleMarkdownLayout.astro
title: "Software Factory: Making AI-Assisted Development Inspectable"
description: "How Software Factory organizes AI-assisted development with product stages, audits, project memory, runtime adapters and human authorization."
category: "Architecture / AI-assisted development"
readingTime: "4 min read"
publishedTime: "2026-11-14"
modifiedTime: "2026-11-14"
image: "/profile.webp"
---

An AI assistant can produce code quickly. The harder question is whether the problem was understood, important decisions were recorded, and the result was checked against the intended behavior. [Software Factory](https://github.com/chintanpuggalok/software-factory) is a prototype that makes those steps more explicit.

## What is Software Factory?

Software Factory is a prototype for AI-assisted product development. It separates stages such as specification, architecture, building, and verification, with explicit audit verdicts and project-local records. It is not an unattended deployment system.

[Explore Software Factory on GitHub](https://github.com/chintanpuggalok/software-factory) · [Read its runtime adapter guide](https://github.com/chintanpuggalok/software-factory/blob/main/docs/runtime-adapters.md)

## Divide the work into inspectable stages

```text
Idea → spec → design → architecture → plan → build → verify → release
          ↕ stage-specific audits, project memory, and human decisions
```

The diagram is a map, not a demand that every small change pass through a heavyweight ceremony. Stages can overlap, and a bounded fix may need only a subset. Their value is in separating questions: What are we building? How will it work? What evidence shows it works?

The prototype uses a Python coordinator with project-local state and resumable stages. Workflow skills describe different kinds of work. Audits use explicit **PASS**, **REVISE**, or **BLOCKED** verdicts so that a review finding is not silently treated as approval. Runtime adapters separate the coordinator from particular agent environments; optional browser checks can exercise a generated prototype.

## Make memory and permission separate

A project needs continuity: its goals, decisions, current plan, evidence, and unresolved questions should survive beyond one conversation. But remembering a proposal is not the same as approving it. The workflow distinguishes recorded research and plans from authorization to install dependencies, spend money, or deploy.

That boundary is especially important with automation. A stage may recommend an action; the person operating the project still controls consequential changes and external side effects. The aim is to make the next action and its evidence visible, not to hide decisions behind the word “autonomous.”

## Keep the claims proportional

The repository calls the factory a prototype. Its coordinator can plan and generate a static prototype, but it does not automatically modify an existing application through that build path. Automatic task routing, unattended release, and deployment are not implemented.

The trade-off is overhead: stages and audit records take time. They are most useful when scaled to the risk and complexity of the work. The underlying lesson is simple: faster generation helps only if the resulting decisions and verification remain understandable to the people responsible for them.

## Explore the project

- [Browse Software Factory and its documented capabilities](https://github.com/chintanpuggalok/software-factory).
- [Read about runtime adapters](https://github.com/chintanpuggalok/software-factory/blob/main/docs/runtime-adapters.md).
- [See the Diwali Courtyard architecture](/writing/diwali-courtyard-architecture/) for a concrete example of documenting rules, state, and verification.

This article reflects the repository inspected on November 14, 2026.
