# Product chapters

Storyboard the reason for each move. Example for a field recorder, with normalized progress p and indicative ranges only.

| Range | Visible change | Reading hold |
|---|---|---|
| 0–.20 | Full silhouette, product name | Identify the object |
| .20–.48 | Yaw 35° toward the input jack | Keep the jack on the same grid line |
| .48–.72 | Stationary macro crop | Read the input specification |
| .72–1 | Return to hand scale | Reveal availability and an ordinary link |

Use a tall section with a sticky stage and adjacent normal-flow copy. Check ancestors for overflow containers and insufficient height. Unpin in short viewports and reduced motion. For a named section with a sticky stage of height h, p = clamp(-section.top / (section.height - h), 0, 1). Guard zero travel. Interpolate each segment locally with smoothstep t²(3−2t), keeping scrub reversible and avoiding extra time lag. Drive camera, object and label from the same p. Use separate nested wrappers for perspective, scroll and pointer transforms.

The scroll-scene template instead measures the full passage of an element through the viewport. Its product example progressively turns between two photographs. For continuous spin use a model or an aligned sequence. Lock camera framing and exposure across renders. Compute index = round(p × (count − 1)). Render a sized poster first, decode the current frame and a small directional window, evict distant frames and close ImageBitmaps. Paint only if the resolved index still matches the latest request. Keep the last good frame through gaps. Size the canvas backing store on resize. Budget decoded memory as width × height × 4 per frame.

For progressive text use a line wrapper with overflow clip and padded descenders. Reveal its inner span from 105% Y. Preserve an unsplit accessible label and default visible content. Limit parallax to spare crop area. For horizontal galleries prefer native overflow-x and proximity snap. If a pinned track is essential, translate by −p × max(0, scrollWidth − clientWidth), remeasure after fonts and images, map focus to the matching scroll position and revert to normal flow on narrow screens.

For multi-track GSAP work register ScrollTrigger in a browser boundary, scope selectors to the root and revert the context on teardown. Example inside an effect with imported gsap, root element and registered plugin:

~~~js
const mm = gsap.matchMedia()
mm.add('(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
  const tl = gsap.timeline({defaults:{ease:'none'}, scrollTrigger:{
    trigger:root, pin:true, scrub:true, end:()=>'+='+innerHeight*1.5,
    invalidateOnRefresh:true
  }})
  tl.to(root.querySelector('[data-product]'), {rotationY:35, duration:2})
    .to({}, {duration:1})
    .to(root.querySelector('[data-product]'), {rotationY:0, duration:2})
})
return () => mm.revert()
~~~

Use one pin mechanism per section. Refresh after geometry changes. If Lenis is justified, use one clock, forward scroll updates to ScrollTrigger and detach both ticker and listeners on destroy. Test hash links, history restore, keyboard and nested scroll regions.
