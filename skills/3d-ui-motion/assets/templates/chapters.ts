import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Call after mount on a stage containing a decorative data-product element.
export function chapters(root: HTMLElement) {
  const product = root.querySelector<HTMLElement>("[data-product]")
  if (!product) throw new Error("Missing product")
  gsap.registerPlugin(ScrollTrigger)
  const mm = gsap.matchMedia()
  mm.add("(min-width:900px) and (min-height:640px) and (prefers-reduced-motion:no-preference)", () => {
    gsap.timeline({defaults:{ease:"none"}, scrollTrigger:{
      trigger:root, pin:true, scrub:true, end:()=>"+="+innerHeight*1.5,
      invalidateOnRefresh:true
    }})
      .to(product, {rotationY:35, duration:2})
      .to({}, {duration:1})
      .to(product, {rotationY:0, duration:2})
  })
  return () => mm.revert()
}
