import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { site } from "@/content/site"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { cn } from "@/lib/utils"
import { RevealText } from "./reveal-text"

export function Services() {
  const section = React.useRef<HTMLElement>(null)
  const row = React.useRef<HTMLDivElement>(null)
  const [reduced] = React.useState(() => typeof window !== "undefined" && prefersReducedMotion())

  useGSAP(
    () => {
      if (reduced) return
      const mm = gsap.matchMedia()
      const rail = (from: number, to: number) => () => {
        gsap.fromTo(
          row.current,
          { xPercent: from },
          { xPercent: to, ease: "none", scrollTrigger: { trigger: section.current, start: "top 20%", end: "bottom bottom", scrub: true } }
        )
      }
      mm.add("(min-width: 1026px)", rail(70, -33))
      mm.add("(min-width: 542px) and (max-width: 1025px)", rail(50, -65))
      mm.add("(max-width: 541px)", rail(50, -77))
    },
    { scope: section }
  )

  return (
    <section ref={section} id="services" className={cn("relative w-screen bg-ink", !reduced && "h-[275vh]")}>
      <div className="relative w-[60%] px-[4vw] pt-[6vw] max-[1025px]:w-[85%] max-[1025px]:px-[5vw] max-[1025px]:pt-[15vw] max-md:w-full">
        <RevealText as="h2" className="text-[5.5vw] leading-[1.15] max-[1025px]:text-[7vw] max-md:text-[9vw]">
          {site.services.title.join("\n")}
        </RevealText>
        <RevealText
          stagger={0.008}
          className="mt-[1.5vw] w-[75%] text-[1.25vw] text-white/90 max-[1025px]:mt-[5vw] max-[1025px]:w-full max-[1025px]:text-[2.5vw] max-md:text-[4.5vw]"
        >
          {site.services.intro}
        </RevealText>
      </div>

      <div className={cn("flex w-screen flex-col overflow-hidden", !reduced && "sticky top-0 h-screen max-md:mt-[-30vw]")}>
        <div className="relative flex flex-1 items-center">
          <div
            ref={row}
            className={cn(
              "flex gap-[1.6vw] px-[4vw] will-change-transform max-[1025px]:gap-[2.5vw] max-md:gap-[6vw]",
              reduced && "grid grid-cols-3 py-[5vw] max-[1025px]:grid-cols-2 max-md:grid-cols-1"
            )}
          >
            {site.services.items.map((s) => (
              <a
                key={s.title}
                href="#contact"
                className={cn(
                  "group relative flex h-[30vw] w-[27vw] shrink-0 flex-col justify-between overflow-hidden rounded-lg border border-white/20 bg-coal p-[1.6vw]",
                  "max-[1025px]:h-[65vw] max-[1025px]:w-[55vw] max-[1025px]:p-[3vw] max-md:h-[85vw] max-md:w-[75vw] max-md:p-[5vw]",
                  reduced && "h-auto min-h-[22vw] w-auto"
                )}
              >
                <div aria-hidden className="absolute inset-0 bg-flame mask-radial-fill group-hover:[--fill:100%] group-focus-visible:[--fill:100%]" />
                <div className="relative flex justify-end">
                  <span
                    aria-hidden
                    className="relative flex size-[3vw] min-h-9 min-w-9 items-center justify-center overflow-hidden rounded-full border border-white/30 transition-colors duration-300 group-hover:bg-white group-hover:text-ink max-[1025px]:size-[7vw] max-md:size-[9vw]"
                  >
                    <ArrowUpRight className="size-5 transition-transform duration-300 ease-out group-hover:translate-x-[150%] group-hover:-translate-y-[150%]" />
                    <ArrowUpRight className="absolute size-5 -translate-x-[150%] translate-y-[150%] transition-transform duration-300 ease-out group-hover:translate-0" />
                  </span>
                </div>
                <div className="relative">
                  <h3 className="mb-[1vw] text-[2.5vw] max-[1025px]:text-[5vw] max-md:text-[6.5vw]">{s.title}</h3>
                  <ul className="space-y-[0.4vw] max-[1025px]:space-y-[1vw] max-md:space-y-[1.8vw]">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-[0.7vw] text-[1.25vw] max-[1025px]:gap-[1.5vw] max-[1025px]:text-[3vw] max-md:gap-[2.5vw] max-md:text-[4vw]">
                        <span aria-hidden className="size-1.5 rounded-full bg-white" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
