---
name: 3d-ui-motion
description: Design and implement premium web interfaces with purposeful motion, cinematic scrolling, interactive 3D, and creative visual effects. Use for web micro-interactions, 3D product viewers, scroll storytelling and motion accessibility or performance fixes. Skip unrelated infrastructure and data work.
---

# 3D UI Motion

Use for web art direction, interaction design and implementation, including motion-specific accessibility or performance work. Skip unrelated backend, database and ordinary debugging tasks.

## Decide before building

For small edits, implement directly. For a larger experience, infer the audience, product promise and primary action. Inspect the affected route, nearest reusable components, styles and package manifest. Preserve brand and framework conventions. Choose a focal subject, type hierarchy, grid and one signature interaction that explains the product. Design the static composition first. Prefer simple motion executed precisely.

Choose the lowest level that serves the brief, usually 1 or 2.

| Level | Use when | Treatment |
|---|---|---|
| 0 | Static brief, reduced motion or failed enhancement | Complete reading order, instant feedback, still images |
| 1 | Frequent tasks, SaaS, commerce | Short state changes, focus and press feedback |
| 2 | Product benefits need sequencing | One sticky subject, chapter changes and holds |
| 3 | Exploration is central to a studio or portfolio | Directed transitions and optional pointer response |
| 4 | Spatial inspection or an immersive world is the product | Lazy interactive scene with equivalent DOM controls |

Reduce a level on sustained frame misses or constrained devices. Honor reduced motion immediately, including preference changes. Keep essential interactions available at level 0.

## Choose the smallest stack

Use CSS, Tailwind utilities, SVG and CSS perspective for simple states. Use Motion (or existing Framer Motion) for component choreography and GSAP ScrollTrigger for complex synchronized scroll timelines. Prefer native scroll. Consider Lenis only for a demonstrated synchronization need. Use Three.js or React Three Fiber for real geometry, Drei for specific helpers, Spline for supplied authored scenes. Justify GLSL by a visible effect. Reuse installed tools and avoid overlapping libraries or competing writers on one transform.

## Load on demand

Start with only the relevant row. Open templates individually from assets/templates when adapting them. Keep React and TypeScript examples optional.

| Need | Reference | Templates |
|---|---|---|
| Identity, typography, originality, inspiration | [Art direction](references/design-direction.md) | — |
| Apple-inspired chapter or product scrub | [Scroll](references/scroll-storytelling.md) | scroll-scene.tsx, product-showcase.tsx, parallax-section.tsx, chapters.ts |
| Controls and small feedback | [Interaction](references/micro-interactions.md) | magnetic-button.tsx, motion-tokens.ts, animation-presets.ts, save-button.tsx, iris.css |
| Studio work and route choreography | [Transitions](references/cinematic-transitions.md) | — |
| Models, lighting and cameras | [3D](references/threejs-patterns.md) | scene-3d.tsx, studio.tsx |
| Distortion or particles | [Shaders](references/shader-effects.md) | — |
| Complex rendering or QA | [Performance and access](references/performance-accessibility.md) | — |
| Testing this skill only | [Evaluations](references/evaluations.md) | — |

## Implement and verify

Make targeted edits. Reuse components, isolate browser effects in client boundaries and leave server content usable. Avoid broad scans and unnecessary delegation. Keep actions independent of animation completion.

- Check narrow, wide and short viewports, text zoom, focus order, touch, native scrolling and reduced motion.
- Inspect start, midpoint, reverse and settled frames. Test failure paths, route remounts and cleanup. Profile costly effects against 60 fps where feasible.
- Remove decoration without a content or feedback purpose. Never trade function, access or performance for spectacle.
- Summarize changes and measured results briefly. Identify untested conditions.
