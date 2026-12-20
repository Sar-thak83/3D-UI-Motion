# Local displacement

Use a shader when the image itself must bend around a pointer. A simple reveal belongs in CSS or SVG. Start with this Three.js ShaderMaterial fragment body for an opaque sRGB photograph on a UV plane. Pass vUv = uv from the vertex shader, use a color-managed map and include output conversion only at the final display pass.

~~~glsl
uniform sampler2D photo;
uniform vec2 center;
uniform float aspect;
uniform float strength;
uniform float phase;
varying vec2 vUv;
void main() {
  vec2 scale = vec2(aspect, 1.);
  vec2 d = (vUv - center) * scale;
  float r = length(d);
  float falloff = 1. - smoothstep(.0, .32, r);
  vec2 flow = d / max(.001, r) * sin(32. * r - phase);
  vec2 p = vUv + flow / scale * falloff * clamp(strength, 0., .018);
  gl_FragColor = texture2D(photo, clamp(p, vec2(.001), vec2(.999)));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
~~~

Map pointer into local UV with Y inverted, correcting for cover crop or using a raycast UV. Ramp strength from zero and back to zero on leave. Drive phase from elapsed time only during the impulse. For liquid transitions perturb a second sample in the opposite direction and mix by progress. Multiply displacement by 4p(1−p) so endpoints match stills. Keep text and controls in the DOM.

For interactive particles sample a meaningful silhouette once into typed attributes. Use Points with one draw call and a vertex uniform for pointer repulsion. Bound point size and overdraw, thin density before lowering the whole page resolution. Stop rendering at rest. On compile failure, context loss or reduced motion restore the plain image.
