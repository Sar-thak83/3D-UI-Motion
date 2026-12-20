"use client"
import { useEffect, useRef } from "react"

// Decorative, demand-rendered study. Keep meaningful information in the poster and DOM.
export function Scene3D({poster, alt}: {poster:string, alt:string}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas || typeof IntersectionObserver === "undefined" ||
        typeof ResizeObserver === "undefined") return
    const media = matchMedia("(prefers-reduced-motion: no-preference)")
    let visible = false, disposed = false, loading = false, failed = false
    let draw: (() => void) | undefined
    let release: (() => void) | undefined
    let frame = 0, yaw = 0, pitch = 0
    const active = () => !disposed && !failed && visible && media.matches && !document.hidden
    const fail = () => {
      failed = true
      canvas.style.opacity = "0"
      release?.()
      release = draw = undefined
    }
    const request = () => {
      if (!active() || !draw || frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        if (active()) {
          try { draw?.() } catch { fail() }
        }
      })
    }
    const sync = async () => {
      if (!media.matches) canvas.style.opacity = "0"
      if (!active() || loading) return
      if (draw) return request()
      loading = true
      try {
        const T = await import("three")
        if (!active()) return
        const renderer = new T.WebGLRenderer({canvas, antialias:true})
        release = () => renderer.dispose()
        const scene = new T.Scene()
        scene.background = new T.Color(0x101518)
        const camera = new T.PerspectiveCamera(36, 1, .1, 30)
        const mesh = new T.Mesh(new T.TorusKnotGeometry(.72,.21,128,20),
          new T.MeshStandardMaterial({color:0x72c6c1, metalness:.35, roughness:.28}))
        release = () => {
          mesh.geometry.dispose()
          mesh.material.dispose()
          renderer.dispose()
        }
        const key = new T.DirectionalLight(0xfff2de, 3)
        key.position.set(3,4,2)
        const rim = new T.DirectionalLight(0x91bdff, 4)
        rim.position.set(-3,1,-2)
        scene.add(mesh,key,rim,new T.HemisphereLight(0xffffff,0x435765,1))
        renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
        let w = 0, h = 0
        draw = () => {
          const {clientWidth:x, clientHeight:y} = canvas
          if (!x || !y) return
          if (w !== x || h !== y) {
            w = x
            h = y
            renderer.setSize(w,h,false)
            camera.aspect = w/h
            camera.position.z = Math.min(25, 5/Math.min(1,camera.aspect))
            camera.updateProjectionMatrix()
          }
          mesh.rotation.set(pitch,yaw,0)
          renderer.render(scene,camera)
          canvas.style.opacity = "1"
        }
        request()
      } catch { fail() }
      finally { loading = false }
    }
    const move = (e:PointerEvent) => {
      if (!active() || e.pointerType !== "mouse") return
      const r = canvas.getBoundingClientRect()
      yaw = (e.clientX-r.left)/r.width-.5
      pitch = (e.clientY-r.top)/r.height-.5
      request()
    }
    const reset = () => { yaw = pitch = 0; request() }
    const size = new ResizeObserver(request)
    const view = new IntersectionObserver(entries => {
      visible = entries[entries.length-1].isIntersecting
      void sync()
    })
    size.observe(canvas)
    view.observe(canvas)
    canvas.addEventListener("webglcontextlost", fail)
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerleave", reset)
    document.addEventListener("visibilitychange", sync)
    media.addEventListener("change", sync)
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      view.disconnect()
      size.disconnect()
      canvas.removeEventListener("webglcontextlost", fail)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerleave", reset)
      document.removeEventListener("visibilitychange", sync)
      media.removeEventListener("change", sync)
      canvas.style.opacity = "0"
      release?.()
    }
  }, [])
  return <div style={{position:"relative",aspectRatio:"4/3"}}>
    <img src={poster} alt={alt} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
    <canvas ref={ref} aria-hidden="true" style={{
      position:"absolute",inset:0,width:"100%",height:"100%",opacity:0
    }}/>
  </div>
}
