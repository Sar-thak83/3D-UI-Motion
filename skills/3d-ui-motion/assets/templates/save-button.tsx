"use client"
import { motion, useReducedMotion } from "motion/react"
import { feedbackSpring } from "./animation-presets"

export function SaveButton({saved, toggle}: {saved:boolean, toggle:()=>void}) {
  const reduce = useReducedMotion()
  return <button type="button" aria-pressed={saved} onClick={toggle}>
    <motion.span aria-hidden="true" style={{display:"inline-block"}}
      initial={false} animate={{scale:saved && reduce === false ? 1.18 : 1}}
      transition={reduce === false ? feedbackSpring : {duration:0}}>
      {saved ? "★" : "☆"}
    </motion.span> Save
  </button>
}
