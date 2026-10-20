import * as React from "react"

import { site } from "@/content/site"
import { gsap, useGSAP, prefersReducedMotion, DESKTOP } from "@/lib/gsap"
import { Artwork } from "./artwork"
import { RevealText } from "./reveal-text"

export function Work() {
  const section = React.useRef<HTMLElement>(null)
  const dome = React.useRef<HTMLDivElement>(null)
  const progress = React.useRef<HTMLDivElement>(null)
  const dots = React.useRef<(HTMLSpanElement | null)[]>([])
  const slides = React.useRef<(HTMLDivElement | null)[]>([])
  const projects = site.projects

  useGSAP(
    () => {
      const reduced = prefersReducedMotion()
      const steps = projects.length - 1
      const desktop = window.matchMedia(DESKTOP).matches

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "10% top",
          end: "bottom bottom",
          scrub: true,
          snap: reduced ? undefined : { snapTo: 1 / steps, duration: { min: 0.2, max: 0.6 }, ease: "power1.inOut" },
        },
      })

      gsap.set(progress.current, { scaleY: 0 })
      gsap.set(dots.current[0], { backgroundColor: "#ffffff", borderColor: "#ffffff" })
      gsap.set(dots.current.slice(1), { backgroundColor: "#F06A0E", borderColor: "rgb(255 255 255 / 0.5)" })
      gsap.set(slides.current.slice(1), reduced ? { opacity: 0 } : { yPercent: 100 })

      tl.to(progress.current, { scaleY: 1, ease: "none", duration: steps }, 0)
      for (let i = 0; i < steps; i++) {
        tl.to(slides.current[i + 1], reduced ? { opacity: 1, duration: 1 } : { yPercent: 0, ease: "power2.inOut", duration: 1 }, i)
        tl.to(slides.current[i], { filter: "brightness(0.3)", ease: "power2.inOut", duration: 1 }, i)
        tl.set(dots.current[i + 1], { backgroundColor: "#ffffff", borderColor: "#ffffff" }, i + 1)
      }

      if (reduced) return
      // Flame dome rises out of the hero and flattens as it settles.
      const enter = { trigger: section.current, start: "top bottom", end: "30% bottom", scrub: true }
      gsap.to(dome.current, { yPercent: desktop ? -70 : -50, ease: "none", scrollTrigger: enter })
      gsap.fromTo(
        dome.current,
        { clipPath: "ellipse(150% 100% at 50% 100%)" },
        { clipPath: "ellipse(60% 100% at 50% 100%)", ease: "power2.out", scrollTrigger: { ...enter } }
      )
    },
    { scope: section }
  )

  return (
    <section ref={section} id="work" className="relative h-[360vh] w-screen pt-[8vw] max-[1025px]:pt-[30vw]">
      <div ref={dome} className="absolute top-0 left-0 z-[2] h-[50vh] w-full bg-flame will-change-[clip-path]" />

      <div className="sticky top-0 z-[3] flex h-screen w-screen flex-col items-center justify-center gap-[5vw] overflow-hidden bg-flame px-[4vw] max-[1025px]:gap-12 max-[1025px]:px-[5vw] max-md:gap-[7vw]">
        <RevealText as="h2" className="text-center text-[5.5vw] leading-[1.1] max-[1025px]:text-[6.5vw] max-md:text-[9vw]">
          {site.work.title}
        </RevealText>

        <div className="flex w-full items-center gap-[4vw] max-[1025px]:flex-col max-[1025px]:items-start max-[1025px]:gap-16 max-md:gap-[8vw]">
          {/* Project index with progress rail */}
          <div className="relative w-[32%] max-[1025px]:w-[50%] max-md:w-full">
            <div className="absolute top-[2.5vw] left-1 h-[21vw] w-px bg-white/20 max-[1025px]:top-[1vw] max-[1025px]:h-[33vw] max-md:h-[52vw]" />
            <div ref={progress} className="absolute top-[2.5vw] left-1 h-[21vw] w-px origin-top bg-white max-[1025px]:top-[1vw] max-[1025px]:h-[33vw] max-md:h-[52vw]" />
            <ol className="flex flex-col max-[1025px]:gap-[4vw] max-md:gap-[5vw]">
              {projects.map((p, i) => (
                <li key={p.title} className="relative flex h-[7vw] items-center gap-[1.2vw] max-md:h-auto max-md:gap-[5vw]">
                  <span
                    ref={(el) => {
                      dots.current[i] = el
                    }}
                    className="mt-[-1.5vw] size-2.5 shrink-0 rounded-full border max-[1025px]:mt-[-4vw] max-md:mt-[-7vw]"
                  />
                  <div>
                    <h3 className="text-[1.5vw] max-[1025px]:text-[3.5vw] max-md:text-[5.5vw]">
                      {p.url ? (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="link-wipe">
                          {p.title}
                        </a>
                      ) : (
                        p.title
                      )}
                    </h3>
                    <p className="text-[1vw] text-white/90 max-[1025px]:text-[2.5vw] max-md:text-[4.2vw]">{p.tags.join("  •  ")}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Stacked previews */}
          <div className="relative h-[38vw] w-full overflow-hidden rounded-xl max-[1025px]:h-[52vw] max-[1025px]:rounded-lg">
            {projects.map((p, i) => (
              <div
                key={p.title}
                ref={(el) => {
                  slides.current[i] = el
                }}
                className="absolute inset-0 overflow-hidden rounded-xl bg-cream max-[1025px]:rounded-lg"
                style={{ zIndex: i + 1 }}
              >
                <Artwork title={p.title} image={p.image} index={i} progress={p.progress} label={p.progress === undefined} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Soft flame horizon bleeding into the next section */}
      <div className="absolute bottom-[-10%] left-0 h-[60vh] w-screen overflow-hidden max-[1025px]:bottom-[-13%]">
        <div className="absolute bottom-[35%] left-[-7.5%] z-[2] h-[40vh] w-[115%] bg-flame blur-2xl max-[1025px]:bottom-1/2 max-[1025px]:left-[-10%] max-[1025px]:w-[120%] max-[1025px]:blur-lg" />
      </div>
    </section>
  )
}
