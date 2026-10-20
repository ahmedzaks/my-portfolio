import * as React from "react"

import { site } from "@/content/site"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { cn } from "@/lib/utils"
import { RevealText } from "./reveal-text"

export function Faq() {
  const section = React.useRef<HTMLElement>(null)
  const [open, setOpen] = React.useState<number | null>(0)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.utils.toArray<HTMLElement>(".faq-item").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } })
      })
    },
    { scope: section }
  )

  return (
    <section ref={section} id="faq" className="relative w-screen bg-ink px-[10vw] py-[6vw] max-[1025px]:px-[5vw] max-[1025px]:py-[12vw]">
      <RevealText as="h2" className="mb-[6vw] text-center text-[5.5vw] leading-[1.1] max-[1025px]:text-[7vw] max-md:text-[9vw]">
        Frequently Asked Questions
      </RevealText>

      <div>
        {site.faq.map((item, i) => (
          <FaqItem key={item.q} q={item.q} a={item.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
        ))}
      </div>
    </section>
  )
}

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = React.useId()

  return (
    <div className="faq-item border-b border-white/10">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-8 text-left max-md:gap-4 max-md:py-5"
        >
          <span className="text-[1.5vw] max-[1025px]:text-[2.6vw] max-md:text-[4.2vw]">{q}</span>
          <span aria-hidden className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 max-[1025px]:size-11 max-md:size-9">
            <span
              className={cn(
                "absolute inset-0 rounded-full bg-flame transition-transform duration-300 ease-in-out group-hover:scale-100",
                open ? "scale-100" : "scale-0"
              )}
            />
            <span className="absolute z-[2] h-0.5 w-4 rounded-full bg-white max-md:w-3" />
            <span className={cn("absolute z-[2] h-0.5 w-4 rounded-full bg-white transition-transform duration-300 ease-out max-md:w-3", open ? "rotate-0" : "rotate-90")} />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        className={cn("grid transition-[grid-template-rows] duration-500 ease-out-expo", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
      >
        <div className="overflow-hidden">
          <p className="w-[80%] pr-[3vw] pb-8 text-[1.25vw] leading-[1.6] text-white/80 max-[1025px]:w-full max-[1025px]:pr-0 max-[1025px]:text-[2.2vw] max-md:pb-5 max-md:text-[3.8vw]">
            {a}
          </p>
        </div>
      </div>
    </div>
  )
}
