# Studio direction

Choose one continuity cue such as a project image, horizon or typographic edge. For an agency specializing in fabrication, use an oversized project number beside a material close-up. On selection, expand the close-up into the case study and let the number settle into a caption. On mobile, put the project name and link before the crop. Preserve a plain index and back navigation.

Suggested 600ms edit, adjustable to content and interaction frequency

- 0–140ms fade secondary labels. Keep the selected subject anchored.
- 80–480ms expand an inset clip-path from the selected edge while the nested image settles from scale 1.045 to 1. Keep a backing color under both layers to prevent flashes.
- 340–600ms reveal heading then caption, offset by 40ms. Cap stagger count so a long list never waits. Use one low-opacity radial light tied to the subject. Use static fine grain only to tame visible banding, behind text.

For same-document shared elements, assign one unique view-transition-name per participating pair. Feature-detect document.startViewTransition and pass a callback that resolves after the new DOM commits. When unsupported or reduced, call the same update directly. Use router integration if available. Never invoke the mutation twice on a skipped transition. Restore focus to the new heading on forward navigation and to the prior selection on return. Cancel stale work on rapid navigation. Avoid simultaneous router fades and browser snapshots.

For a continuous camera cut match outgoing and incoming subject size, direction and lighting. Warm the incoming asset near visibility and hold a still if decoding misses the cut. Use displacement only inside media. Test interrupted loads, back/forward and scroll restoration.
