import { timing } from "./motion-tokens"

export function transition(kind: "press" | "settle" | "reveal", reduced: boolean) {
  if (reduced) return "none"
  return ["transform", "opacity"].map(property =>
    `${property} ${timing[kind]}ms ${timing.ease}`
  ).join(", ")
}

export const feedbackSpring = {
  type: "spring", stiffness: 320, damping: 32, mass: 1
} as const
