---
layout: ../../layouts/ArticleMarkdownLayout.astro
title: "toon-lab: Treating Animation as Data"
description: "How toon-lab uses JSON character rigs, performance data and deterministic rendering to explore programmatic 2D and 3D animation."
category: "Creative engineering / Animation"
readingTime: "4 min read"
publishedTime: "2026-11-14"
modifiedTime: "2026-11-14"
image: "/profile.webp"
---

What if an animation workflow described a character's performance as editable data instead of requiring every frame to be drawn by hand? That is the central experiment behind [toon-lab](https://github.com/chintanpuggalok/toon-lab).

The idea is not that data automatically produces good acting. It is that a structured description can make an animated performance easier to generate, inspect, and revise.

## What is toon-lab?

toon-lab is an animation research project that describes character rigs and performances as structured data, then renders them into frames for review. Its examples include a 2D cutout prototype and separate Blender-based 3D experiments.

[Explore toon-lab on GitHub](https://github.com/chintanpuggalok/toon-lab) · [See the 2D prototype](https://github.com/chintanpuggalok/toon-lab/tree/main/prototype)

## From rig to performance to frames

```text
Character description → rig data + performance / timing data
                                     ↓
                         renderer → frames → video
                                     ↑
                       review stills and playback
```

A **rig** describes the character's movable parts and how they relate to one another. A **performance** describes changes over time: poses, timing, and expressions. Separating the two means a character can be reused in different shots, while a particular performance can be adjusted without editing every rendered frame.

The repository includes JSON schemas for character and performance data and a 2D cutout prototype. It also contains separate examples exploring other routes, including Blender-based 3D work. These are related experiments, not a claim that every scene uses the same renderer.

## Review the movement, not just the output file

A technically valid render can still feel lifeless. The documented review loop makes a few important moments visible: the start of a movement, its extreme pose, and the settle. A contact sheet helps expose weak silhouettes and broken joints; playback reveals timing and rhythm that a still cannot show.

The next revision should target the keys or timing responsible for the problem. That is more useful than treating the entire video as an opaque artifact and starting again. The project also compares cutout, hand-drawn, 3D-toon, and video-driven recipes, each with different production costs and visual limits.

## The trade-off

A structured pipeline makes repeatable rendering and targeted changes practical. But a reproducible frame is not necessarily an appealing one. Rigs can limit deformation, timing can feel wrong, and visual continuity needs judgment across the whole shot. Model, voice, and asset rights also need separate review.

The lesson is to use automation for the work it makes inspectable—data, rendering, iteration—while keeping creative assessment in the loop.

## Explore the project

- [Browse toon-lab](https://github.com/chintanpuggalok/toon-lab) for the research and examples.
- [Explore the 2D rig prototype](https://github.com/chintanpuggalok/toon-lab/tree/main/prototype) and its local preview instructions.
- [Read about the system-design reels workflow](/writing/system-design-reels-methodology/) for another structured video-production process.

This article describes the repository inspected on November 14, 2026.
