import { ScrollScene } from "./scroll-scene"

export function ParallaxSection({src, alt}: {src:string, alt:string}) {
  return <ScrollScene>
    <div style={{overflow:"hidden", aspectRatio:"16/9"}}>
      <img src={src} alt={alt} loading="lazy" style={{
        width:"100%", height:"100%", objectFit:"cover",
        transform:"translateY(calc(4% - var(--pass, .5) * 8%)) scale(1.1)"
      }}/>
    </div>
  </ScrollScene>
}
