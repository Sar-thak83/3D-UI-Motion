import { ScrollScene } from "./scroll-scene"
import type { ReactNode } from "react"

// Supply equivalent views of the same subject. Describe both in the caption.
export function ProductShowcase({front, detail, caption}: {
  front:string, detail:string, caption:ReactNode
}) {
  return <ScrollScene>
    <figure style={{margin:0}}>
      <div style={{display:"grid", perspective:1000, aspectRatio:"4/3"}}>
        {[front, detail].map((src, i) =>
          <img key={i} src={src} alt="" style={{
            gridArea:"1 / 1", width:"100%", height:"100%", minHeight:0,
            objectFit:"contain", opacity:i ? "clamp(0, var(--pass, 0) * 5 - 2, 1)" : "clamp(0, 3 - var(--pass, 0) * 5, 1)",
            transform:`rotateY(calc(${i*16}deg - clamp(0deg, var(--pass, 0) * 48deg - 16deg, 16deg)))`
          }}/>)}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  </ScrollScene>
}
