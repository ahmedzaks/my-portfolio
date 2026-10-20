import * as React from "react"

import { site } from "@/content/site"
import { gsap, useGSAP, prefersReducedMotion, DESKTOP } from "@/lib/gsap"
import { RevealText } from "./reveal-text"

/** Client marks fly out of the depth of the screen, past the viewer, in small waves. */
export function Clients() {
  const section = React.useRef<HTMLElement>(null)
  const grid = React.useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".client-mark", grid.current)
      if (!items.length) return
      if (prefersReducedMotion()) {
        gsap.set(items, { opacity: 0.6 })
        return
      }

      const desktop = window.matchMedia(DESKTOP).matches
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: section.current, start: "top 20%", end: "bottom center", scrub: true },
      })
      const inDur = desktop ? 1.5 : 4
      const outDur = desktop ? 1.5 : 3.5
      const waveGap = inDur + 0.4
      const itemGap = desktop ? 0.4 : 0.5

      // Group marks into waves of 2–3.
      const waves: number[][] = []
      for (let i = 0; i < items.length; ) {
        const size = Math.min(items.length - i, gsap.utils.random(2, 3, 1))
        waves.push(Array.from({ length: size }, (_, k) => i + k))
        i += size
      }

      waves.forEach((wave, w) => {
        wave.forEach((idx, k) => {
          const el = items[idx]
          const at = w * waveGap + k * itemGap
          gsap.set(el, {
            transformOrigin: "0% 0%",
            opacity: 0,
            x: desktop ? gsap.utils.random(-180, 180) : 0,
            y: gsap.utils.random(-180, 180),
            filter: "blur(10px)",
            z: desktop ? gsap.utils.random(-2200, -1600) : gsap.utils.random(-550, -400),
          })
          tl.to(el, { z: 0, opacity: 1, filter: "blur(0px)", duration: inDur }, at).to(
            el,
            { filter: "blur(10px)", opacity: 0, z: desktop ? gsap.utils.random(1400, 1800) : gsap.utils.random(500, 700), duration: outDur },
            at + inDur
          )
        })
      })
    },
    { scope: section }
  )

  return (
    <section ref={section} id="clients" className="relative z-[2] h-[240vh] w-screen bg-ink text-center">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center">
        <div className="w-3/5 max-lg:w-4/5">
          <RevealText as="h2" stagger={0.02} className="text-[5.5vw] leading-[1.15] max-lg:text-[7vw] max-md:text-[8vw]">
            {site.clients.title}
          </RevealText>
        </div>
      </div>

      <div className="pointer-events-none sticky top-0 z-20 mt-[-100vh] flex h-screen w-screen items-center justify-center overflow-hidden">
        <div ref={grid} className="grid grid-cols-5 gap-[3vw] perspective-[350vw] max-md:grid-cols-3 max-md:gap-[6vw]">
          {site.clients.items.map((name) => (
            <div key={name} className="client-mark flex h-[8vw] w-[14vw] items-center justify-center max-md:h-[22vw] max-md:w-[26vw]">
              <span className="text-[2.2vw] font-semibold tracking-tight text-white max-md:text-[5vw]">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
