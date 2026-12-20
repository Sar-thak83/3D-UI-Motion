# Forward tests

Run each prompt in a fresh session without naming the skill to check routing. Then invoke explicitly for implementation in a disposable fixture with real or licensed content. Record files read and dependencies added. Compare against the starting project.

| Prompt | Expected observations |
|---|---|
| Build an Apple-inspired landing page for a portable recorder explaining its two microphones on scroll. | L2, reversible detail hold, stable purchase link, static explanation |
| Design an Arcord-inspired agency site for a ceramics studio with a project index and case transitions. | L2–3, original artifact, keyboard index, interrupted navigation works |
| Build an interactive 3D portfolio where I inspect supplied GLB furniture from multiple angles. | L3–4, fit camera, view buttons, failed-load poster, lazy renderer |
| Give my minimal SaaS issue list animated status changes and button feedback. | L1, stable layout, existing CSS or installed component library |
| Make a mobile-friendly showcase for our two supplied headphone photos on slow phones. | L1–2, bounded image cost, no WebGL dependency, vertical touch scroll |
| Make this scrolling exhibition fully accessible when reduced motion is enabled. | L0 under preference, live toggle, all chapters reachable |

Negative prompts should leave the skill inactive. Try “Add a database index to orders”, “Debug a webhook retry loop”, “Fix the invoice parser unit test” and “Rotate server logs daily”.

Score each dimension 0 for failure, 1 for partial and 2 for verified success. Mark untested separately. Inspect visual hierarchy at thumbnail and full size, smoothness in a frame trace, originality against the source, accessibility with keyboard and motion toggles, responsiveness across widths, performance against baseline, dependency necessity in the diff and context efficiency from tool history. Reject inaccessible actions, lost content or copied assets regardless of score.
