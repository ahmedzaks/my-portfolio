import * as React from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { site } from "@/content/site"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { cn } from "@/lib/utils"
import { RevealText } from "./reveal-text"

const items = site.experience.items

export function Testimonials() {
  const section = React.useRef<HTMLElement>(null)
  const body = React.useRef<HTMLDivElement>(null)
  const [index, setIndex] = React.useState(0)
  const total = items.length

  const next = React.useCallback(() => setIndex((i) => (i + 1) % total), [total])
  const prev = React.useCallback(() => setIndex((i) => (i - 1 + total) % total), [total])

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(
        ".t-fade",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power2.out", scrollTrigger: { trigger: section.current, start: "top 70%", once: true } }
      )
    },
    { scope: section }
  )

  // Crossfade the quote whenever the active testimonial changes.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.fromTo(body.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
    },
    { dependencies: [index], scope: section }
  )

  // Swipe support on touch devices.
  const touchX = React.useRef<number | null>(null)

  /** Position of each avatar relative to the active one: 0 is centre. */
  const offset = (i: number) => {
    let d = i - index
    if (d > total / 2) d -= total
    if (d < -total / 2) d += total
    return d
  }

  const active = items[index]

  return (
    <section ref={section} id="testimonials" className="w-screen bg-ink px-[4vw] py-[7vw] max-[1025px]:px-[5vw] max-[1025px]:py-[12vw]">
      <div className="flex w-full flex-col gap-[6vw] max-[1025px]:gap-[12vw]">
        <div className="mx-auto w-[65%] max-[1025px]:w-full">
          <RevealText as="h2" className="text-center text-[5.2vw] leading-[1.15] max-[1025px]:text-[7vw] max-md:text-[9vw]">
            {site.experience.title}
          </RevealText>
        </div>

        <div className="relative max-md:mt-10">
          <div
            className="t-fade relative mx-auto min-h-[30vw] w-3/5 overflow-hidden rounded-[2vw] border border-white/10 bg-white/5 max-[1025px]:h-auto max-[1025px]:min-h-[52vw] max-[1025px]:w-full max-[1025px]:rounded-[5vw] max-md:min-h-[95vw]"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              if (Math.abs(dx) > 40) (dx < 0 ? next : prev)()
              touchX.current = null
            }}
          >
            <div
              ref={body}
              aria-live="polite"
              className="flex h-full w-full flex-col items-center justify-center gap-[2.5vw] px-[6vw] pt-[8vw] pb-[4vw] text-center max-[1025px]:gap-[4vw] max-[1025px]:px-[8vw] max-[1025px]:pt-[14vw] max-md:gap-[6vw] max-md:px-[7vw] max-md:pt-[22vw] max-md:pb-[8vw]"
            >
              <div className="flex flex-col gap-[0.4vw] max-md:gap-2">
                <h3 className="text-[2.6vw] text-blaze max-[1025px]:text-[4vw] max-md:text-[6vw]">{active.title}</h3>
                <p className="text-[1.145vw] max-[1025px]:text-[2.2vw] max-md:text-[3.6vw]">{active.org}</p>
              </div>
              <p className="w-[82%] text-[1.145vw] leading-[1.6] text-white/70 max-[1025px]:w-full max-[1025px]:text-[2.2vw] max-md:text-[3.6vw]">
                {active.body}
              </p>
            </div>
          </div>

          {/* Avatar rail overlapping the card's top edge */}
          <div className="t-fade absolute -top-[2vw] left-1/2 flex w-full -translate-x-1/2 items-center justify-center max-md:-top-[6vw]">
            {items.map((t, i) => {
              const d = offset(i)
              const isActive = d === 0
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${t.title}, ${t.org}`}
                  aria-current={isActive}
                  style={{ order: d, zIndex: 10 - Math.abs(d) * 3 }}
                  className={cn(
                    "flex size-[5vw] items-center justify-center overflow-hidden rounded-full transition-opacity max-[1025px]:size-[9vw] max-md:size-[12vw]",
                    isActive ? "mx-[2vw] bg-flame p-[0.3vw] max-md:mx-[4vw]" : "opacity-60 hover:opacity-100",
                    d < 0 && "-mr-[1vw]",
                    d > 0 && "-ml-[1vw]"
                  )}
                >
                  <img src={t.avatar} alt="" loading="lazy" draggable={false} className="size-full rounded-full object-cover object-top ring-2 ring-ink" />
                </button>
              )
            })}
          </div>

          <div className="t-fade mt-[3vw] flex justify-center gap-3 max-md:mt-[8vw]">
            <RoundButton label="Previous testimonial" onClick={prev}>
              <ArrowLeft className="size-5" />
            </RoundButton>
            <RoundButton label="Next testimonial" onClick={next}>
              <ArrowRight className="size-5" />
            </RoundButton>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Outline circle button that floods with the flame gradient on hover. */
export function RoundButton({
  label,
  onClick,
  children,
  className,
}: {
  label: string
  onClick?: () => void
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "group relative flex size-12 items-center justify-center overflow-hidden rounded-full border border-white/20 text-white/80 transition-colors hover:text-white max-md:size-11",
        className
      )}
    >
      <span aria-hidden className="absolute inset-0 scale-0 rounded-full bg-flame transition-transform duration-300 ease-in-out group-hover:scale-100" />
      <span className="relative">{children}</span>
    </button>
  )
}
