# Feedback with a stable target

Start with the state change. Commit immediately, then animate its explanation. Timings are starting points. Use motion-tokens and animation-presets together for inline CSS transitions or translate their values into project tokens. Apply movement only under prefers-reduced-motion: no-preference.

| Interaction | Technique |
|---|---|
| Press | Compress the inner surface to .98 for 90ms, release over 180ms. Leave hit area and focus ring stationary. |
| Magnetic CTA | Fine hover only. Offset the child by a fraction of center distance, cap at 5px and reset on cancel, blur and leave. |
| Navigation | Place a single underline under the active link. Measure after fonts settle and on resize. Animate translate and scale from the left. Preserve aria-current. |
| Icon | Crossfade two aligned SVG paths or animate stroke-dashoffset. Change accessible state immediately. Hide duplicate graphics from AT. |
| Type | Animate a variable grade axis if supported without reflow. Otherwise slide a clipped duplicate marked aria-hidden. |
| Tilt | Normalize pointer to −1…1 from a stable wrapper. Apply perspective(900px) rotateX(−y × 4deg) rotateY(x × 4deg) to the visual child. Keep controls planar. |

For Motion, use the project's import convention, useReducedMotion and motion values for pointer updates. Start a unit-mass spring near stiffness 320 and damping 32 for quick settling. Lower damping toward 22 for one elastic accent on release. Never delay submit or focus for the spring. Keep hover-only information available through focus or explicit disclosure.
