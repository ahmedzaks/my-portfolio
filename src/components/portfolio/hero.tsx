import * as React from "react"

import { site } from "@/content/site"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { cn } from "@/lib/utils"
import { Artwork } from "./artwork"
import { RevealText } from "./reveal-text"
import { useLenis } from "./smooth-scroll"

export function Hero() {
  const section = React.useRef<HTMLElement>(null)
  const stage = React.useRef<HTMLDivElement>(null)
  const visual = React.useRef<HTMLDivElement>(null)
  const visualParallax = React.useRef<HTMLDivElement>(null)
  const copy = React.useRef<HTMLDivElement>(null)
  const marquee = React.useRef<HTMLDivElement>(null)
  const lenis = useLenis()

  // Hold scrolling until the intro finishes.
  React.useEffect(() => {
    if (!lenis) return
    window.scrollTo(0, 0)
    lenis.stop()
    const id = window.setTimeout(() => lenis.start(), 2400)
    return () => {
      window.clearTimeout(id)
      lenis.start()
    }
  }, [lenis])

  useGSAP(
    () => {
      const reduced = prefersReducedMotion()

      // Intro: diagonal wipe reveals the hero visual.
      const state = { reveal: reduced ? 125 : -40 }
      const setReveal = () => visual.current?.style.setProperty("--reveal", `${state.reveal}%`)
      setReveal()
      if (!reduced) {
        gsap.to(state, { reveal: 125, duration: 3.5, ease: "power2.out", onUpdate: setReveal })
        gsap.fromTo(visual.current, { opacity: 0 }, { opacity: 1, duration: 1.5, ease: "power2.out" })
      } else {
        gsap.set(visual.current, { opacity: 1 })
      }

      // Scroll: the stage shrinks away, uncovering the project marquee behind it.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
      })
      tl.to(stage.current, { scale: 0.5, borderRadius: "1.5vw", ease: "power2.inOut", duration: 1 }, 0)
      gsap.set(marquee.current, { filter: "blur(24px)", opacity: 0.35 })
      tl.to(marquee.current, { filter: "blur(0px)", opacity: 1, ease: "power2.out", duration: 0.18 }, 0.32)

      // Pointer parallax on large screens.
      const mm = gsap.matchMedia()
      mm.add("(min-width: 1025px) and (prefers-reduced-motion: no-preference)", () => {
        const imgX = gsap.quickTo(visualParallax.current, "x", { duration: 1.2, ease: "power3.out" })
        const imgY = gsap.quickTo(visualParallax.current, "y", { duration: 1.2, ease: "power3.out" })
        const txtX = gsap.quickTo(copy.current, "x", { duration: 1.2, ease: "power3.out" })
        const txtY = gsap.quickTo(copy.current, "y", { duration: 1.2, ease: "power3.out" })
        const onMove = (e: MouseEvent) => {
          const nx = (e.clientX / window.innerWidth) * 2 - 1
          const ny = (e.clientY / window.innerHeight) * 2 - 1
          imgX(-30 * nx)
          imgY(-30 * ny)
          txtX(-12 * nx)
          txtY(-12 * ny)
        }
        window.addEventListener("mousemove", onMove)
        return () => window.removeEventListener("mousemove", onMove)
      })
    },
    { scope: section }
  )

  const [colA, colB] = [
    site.marquee.filter((_, i) => i % 2 === 0),
    site.marquee.filter((_, i) => i % 2 === 1),
  ]

  return (
    <section ref={section} id="hero" className="relative h-[300vh] w-screen">
      <div
        ref={stage}
        className="sticky top-0 z-[2] flex h-screen w-screen items-center justify-between overflow-hidden bg-molten px-[4vw] will-change-transform max-[1025px]:items-start max-[1025px]:px-[5vw] max-[1025px]:pt-[30vw]"
      >
        <div ref={copy} className="relative z-10 flex h-fit w-full justify-between max-[1025px]:flex-col max-[1025px]:gap-8">
          <div className="w-[45%] max-[1025px]:w-[62%] max-md:w-full">
            <RevealText as="h1" immediate delay={0.9} className="text-[7.5vw] leading-[1.05] max-[1025px]:text-[12vw] max-md:text-[15vw]">
              {site.hero.title}
            </RevealText>
          </div>
          <div className="flex w-[12%] flex-col justify-between py-[2vw] text-end text-[1.25vw] leading-[1.15] max-[1025px]:w-[40%] max-[1025px]:flex-col-reverse max-[1025px]:gap-20 max-[1025px]:text-start max-[1025px]:text-[3.5vw] max-md:gap-[7vw] max-md:py-0 max-md:text-[4.5vw]">
            <RevealText immediate delay={1.3}>{site.hero.eyebrow}</RevealText>
            <RevealText immediate delay={1.4}>{site.hero.tagline.join("\n")}</RevealText>
          </div>
        </div>

        <div
          ref={visual}
          className={cn(
            "pointer-events-none absolute left-1/2 -translate-x-1/2 opacity-0 mask-reveal-diagonal",
            site.hero.portrait
              ? "bottom-[-64%] size-[180%] max-[1025px]:bottom-[-100%] max-[1025px]:w-[80%] max-md:bottom-[-85%] max-md:w-[120%]"
              : "bottom-[-30vw] aspect-square w-[60vw] max-[1025px]:bottom-[-40vw] max-[1025px]:w-[95vw] max-md:bottom-[-55vw] max-md:w-[140vw]"
          )}
        >
          <div ref={visualParallax} className="h-full w-full">
            {site.hero.portrait ? (
              <img
                src={site.hero.portrait}
                alt={`${site.name} portrait`}
                fetchPriority="high"
                draggable={false}
                className="h-full w-full object-contain select-none"
              />
            ) : (
              <HeroOrb />
            )}
          </div>
        </div>
      </div>

      {/* Revealed as the stage shrinks */}
      <div className="absolute inset-0 bg-ink">
        <div ref={marquee} className="sticky top-0 flex h-screen gap-[2.5vw] overflow-hidden px-[4vw]">
          {[colA, colB].map((col, c) => (
            <div key={c} className="marquee-up flex h-fit w-1/2 flex-col" style={{ "--marquee-duration": c ? "18s" : "10s" } as React.CSSProperties}>
              {[...col, ...col, ...col, ...col].map((src, i) => (
                <div key={i} className="pb-[2.5vw]">
                  <div className="h-[27vw] overflow-hidden max-[1025px]:h-[45vw] max-md:h-[55vw]">
                    <Artwork title="Project preview" image={src} index={i} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Placeholder visual until a portrait is supplied: a rising sun with orbit lines. */
function HeroOrb() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute aspect-square w-[62%] rounded-full bg-[radial-gradient(circle_at_50%_30%,#f4efe9_0%,#ffb37a_18%,#f16b0d_45%,#b01205_80%)] shadow-[0_0_10vw_2vw_rgb(241_107_13/0.5)]" />
      {[74, 87, 100].map((w) => (
        <div key={w} className="absolute aspect-square rounded-full border border-white/15" style={{ width: `${w}%` }} />
      ))}
    </div>
  )
}
