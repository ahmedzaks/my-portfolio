import * as React from "react"
import { Network, ShieldCheck, Users } from "lucide-react"

import { site } from "@/content/site"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { RevealText } from "./reveal-text"

const ICONS = { shield: ShieldCheck, users: Users, network: Network }

export function WhyMe() {
  const section = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        ".why-card",
        { opacity: 0, yPercent: 10 },
        { opacity: 1, yPercent: 0, stagger: 0.08, ease: "power2.out", duration: 0.9, scrollTrigger: { trigger: ".why-grid", start: "top 80%", once: true } }
      )
      gsap.utils.toArray<HTMLElement>(".why-line").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: "power2.inOut", scrollTrigger: { trigger: line, start: "top 90%", once: true } }
        )
      })
    },
    { scope: section }
  )

  return (
    <section ref={section} id="why" className="relative w-screen bg-ink pt-[25vw] pb-[10vw] max-[1025px]:pt-[65vw]">
      <div className="mb-[5vw] text-center max-md:mb-[10vw]">
        <RevealText as="h2" className="text-[5.5vw] leading-[1.1] max-[1025px]:text-[7vw] max-md:text-[9vw]">
          {site.whyMe.title}
        </RevealText>
        <RevealText delay={0.2} className="mt-[1.5vw] text-[1.25vw] max-[1025px]:text-[2.5vw] max-md:mt-[2vw] max-md:text-[4.5vw]">
          {site.whyMe.subtitle}
        </RevealText>
      </div>

      <div className="why-grid grid grid-cols-3 max-[1025px]:grid-cols-1">
        {site.whyMe.items.map((item) => {
          const Icon = ICONS[item.icon]
          return (
            <div
              key={item.title}
              className="why-card flex h-[32vw] flex-col justify-between px-[4vw] pt-[2vw] pb-[3vw] max-[1025px]:h-auto max-[1025px]:px-[5vw] max-[1025px]:py-[6vw]"
            >
              <div>
                <Icon aria-hidden strokeWidth={1.25} className="mb-[2.5vw] size-[3.2vw] min-h-10 min-w-10 text-flame" />
                <h3 className="mb-[2.5vw] text-[2vw] max-[1025px]:mb-[2vw] max-[1025px]:text-[4.2vw] max-md:text-[5.8vw]">{item.title}</h3>
                <p className="text-[1.25vw] leading-normal text-white/80 max-[1025px]:text-[2.8vw] max-md:text-[4vw]">{item.body}</p>
              </div>
              <div className="relative mt-[3vw] h-px w-full bg-white/20">
                <span className="why-line absolute inset-0 h-px w-full origin-left bg-flame" />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
