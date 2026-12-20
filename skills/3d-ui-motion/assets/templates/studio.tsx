"use client"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type { Mesh } from "three"

export function Studio({yaw, instant}: {yaw:number, instant:boolean}) {
  const ref = useRef<Mesh>(null)
  useFrame(({invalidate}, dt) => {
    const mesh = ref.current
    if (!mesh) return
    const delta = yaw - mesh.rotation.y
    if (instant || Math.abs(delta) < .001) mesh.rotation.y = yaw
    else {
      mesh.rotation.y += delta * (1 - Math.exp(-10 * Math.min(.05, dt)))
      invalidate()
    }
  })
  return <>
    <hemisphereLight intensity={1.2}/>
    <directionalLight position={[3,4,2]} intensity={3}/>
    <mesh ref={ref}>
      <torusKnotGeometry args={[.7,.2,128,16]}/>
      <meshStandardMaterial color="#ec6536" roughness={.38}/>
    </mesh>
  </>
}
