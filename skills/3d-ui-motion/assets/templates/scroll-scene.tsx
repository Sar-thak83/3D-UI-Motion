"use client"
import { useEffect, useRef, type ReactNode } from "react"

// Set --pass from 0 at viewport entry to 1 at exit. Default CSS is static.
export function ScrollScene({children, className}: {children: ReactNode, className?: string}) {
  const node = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = node.current
    if (!el || !("IntersectionObserver" in window)) return
    const media = matchMedia("(prefers-reduced-motion: no-preference)")
    let frame = 0, visible = false
    const paint = () => {
      frame = 0
      const {top, height} = el.getBoundingClientRect()
      const p = (innerHeight-top)/Math.max(1,innerHeight+height)
      el.style.setProperty("--pass", String(Math.min(1,Math.max(0,p))))
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint) }
    const stop = () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      cancelAnimationFrame(frame)
      frame = 0
    }
    const sync = () => {
      stop()
      if (!media.matches) el.style.removeProperty("--pass")
      if (!visible || !media.matches || document.hidden) return
      window.addEventListener("scroll", schedule, {passive:true})
      window.addEventListener("resize", schedule)
      schedule()
    }
    const observer = new IntersectionObserver(entries => {
      visible = entries[entries.length-1].isIntersecting
      sync()
    })
    observer.observe(el)
    media.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    return () => {
      stop()
      observer.disconnect()
      media.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
      el.style.removeProperty("--pass")
    }
  }, [])
  return <div className={className} ref={node}>{children}</div>
}
