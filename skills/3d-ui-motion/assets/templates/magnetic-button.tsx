"use client"
import { useEffect, useRef, type ComponentPropsWithoutRef } from "react"
import { transition } from "./animation-presets"

export function MagneticButton({ children, type = "button", disabled, ...props }:
  ComponentPropsWithoutRef<"button">) {
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const button = ref.current
    const face = button?.firstElementChild as HTMLElement | null
    if (!button || !face || disabled) return
    const media = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)")
    function reset() {
      if (!face) return
      face.style.transition = transition("settle", !media.matches)
      face.style.transform = ""
    }
    const move = (e: PointerEvent) => {
      if (!media.matches || e.pointerType === "touch") return reset()
      const r = button.getBoundingClientRect()
      const limit = (v: number) => Math.max(-5, Math.min(5, v * .12))
      face.style.transition = transition("press", false)
      face.style.transform = `translate(${limit(e.clientX-r.left-r.width/2)}px,${limit(e.clientY-r.top-r.height/2)}px)`
    }
    const events = ["pointerleave", "pointercancel", "blur", "pointerdown"]
    events.forEach(name => button.addEventListener(name, reset))
    media.addEventListener("change", reset)
    button.addEventListener("pointermove", move)
    return () => {
      events.forEach(name => button.removeEventListener(name, reset))
      media.removeEventListener("change", reset)
      button.removeEventListener("pointermove", move)
      face.style.transition = "none"
      face.style.transform = ""
    }
  }, [disabled])
  return <button {...props} type={type} disabled={disabled} ref={ref}>
    <span style={{display:"inline-block", pointerEvents:"none"}}>{children}</span>
  </button>
}
