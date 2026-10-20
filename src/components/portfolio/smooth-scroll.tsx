import * as React from "react"
import { ReactLenis, useLenis as useLenisInstance, type LenisRef } from "lenis/react"

import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"

export const useLenis = () => useLenisInstance()

/** Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<LenisRef>(null)
  const [reduced] = React.useState(prefersReducedMotion)

  React.useEffect(() => {
    if (reduced) return
    const tick = (time: number) => ref.current?.lenis?.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(tick)
  }, [reduced])

  if (reduced) return <>{children}</>

  return (
    <ReactLenis root ref={ref} options={{ lerp: 0.1, autoRaf: false }}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  )
}

function ScrollTriggerSync() {
  useLenisInstance(ScrollTrigger.update)
  return null
}
