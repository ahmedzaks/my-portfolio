import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, useGSAP)

export const DESKTOP = "(min-width: 1026px)"
export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)"

export function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION).matches
}

export { gsap, ScrollTrigger, useGSAP }
