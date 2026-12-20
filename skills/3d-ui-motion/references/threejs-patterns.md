# A scene with a purpose

Use scene-3d.tsx for an optional procedural object rendered on demand. Replace its geometry for product work. Keep a sized, visually matched poster beneath it. In Next.js keep data and headings on the server and browser APIs inside effects. For a canvas-only module use dynamic import from a client component. Avoid evaluating WebGL or viewport state during SSR.

## Model pipeline

- For Three.js load a licensed GLB via GLTFLoader. For R3F use a Suspense boundary, error boundary and Drei useGLTF. Clone instances when changing materials or attaching the same scene twice. Do not dispose a shared cached resource while consumers remain.
- Inspect units, normals and pivot. Center on a parent group using Box3 bounds, leaving skeleton and animation tracks intact. Fit a bounding sphere with distance = radius / sin(smaller half FOV), plus breathing room. Horizontal half FOV is atan(tan(vertical half FOV) × aspect). Refit on resize.
- Use a parent for scroll yaw and a child for bounded pointer tilt. Offer ordinary front, side and reset buttons for meaningful inspection. Keep vertical touch scrolling. For requested floating motion use a small sinusoidal offset in world space with a stable shadow and a pause state.
- Interpolate camera target and distance, slerp orientation between authored poses and avoid clipping the object halfway. With R3F use frameloop="demand", invalidate on input and while converging. Mutate refs in useFrame. Damping weight 1 − exp(−k × deltaSeconds) avoids refresh-dependent speed.

## Surface decisions

Match the poster's key direction. Start with broad key, weak sky fill and a narrow rear source. Check silhouette in grayscale. Use a licensed HDR environment filtered for rough reflections via PMREM or Drei Environment. Rotate the environment before adding more lights. Metals need reflected shape contrast. Use near-unit metalness for bare metal and zero for paint. Color maps use sRGB, roughness and normals stay data. For glass give the model thickness and a background to refract. Limit transmission passes and substitute a tinted material on slow devices.

Use depth of field only when focus communicates a feature. Keep labels outside postprocessing and disable blur first under pressure. For an authored Spline scene reserve dimensions, load its viewer near visibility, use its supported event bridge, supply an equivalent poster and release the instance on unmount. Avoid stacking a second renderer over it.

For an existing Fiber app mount Studio inside a lazy Canvas with frameloop="demand", camera position [0,0,5] and dpr={[1,1.5]}. Supply yaw in radians from external view controls. Set instant for reduced motion. Keep the selected view label and fallback image outside Canvas.
