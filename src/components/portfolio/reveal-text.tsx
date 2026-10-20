import * as React from "react"

import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type RevealTextProps = {
  /** Text to reveal. Use "\n" for a hard line break. */
  children: string
  as?: "h1" | "h2" | "h3" | "p"
  className?: string
  delay?: number
  stagger?: number
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean
}

/** Word-by-word rise-in, masked per word. */
export function RevealText({
  children,
  as: Tag = "p",
  className,
  delay = 0,
  stagger = 0.03,
  immediate = false,
}: RevealTextProps) {
  const ref = React.useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const words = ref.current?.querySelectorAll("[data-word]")
      if (!words?.length) return
      if (prefersReducedMotion()) {
        gsap.set(words, { y: 0, yPercent: 0 })
        return
      }
      // y: 0 clears the inline pre-paint offset so only yPercent drives the motion.
      gsap.fromTo(
        words,
        { y: 0, yPercent: 110 },
        {
          yPercent: 0,
          duration: 1,
          ease: "power3.out",
          stagger,
          delay,
          scrollTrigger: immediate ? undefined : { trigger: ref.current, start: "top 85%", once: true },
        }
      )
    },
    { scope: ref }
  )

  const lines = children.split("\n")

  return (
    <Tag ref={ref as React.Ref<never>} className={className} aria-label={children.replace(/\n/g, " ")}>
      {lines.map((line, li) => (
        <React.Fragment key={li}>
          {li > 0 && <br />}
          {line.split(" ").map((word, wi) => (
            <span key={wi} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-top">
              <span data-word className="inline-block" style={{ transform: "translateY(110%)" }}>
                {word}
                {wi < line.split(" ").length - 1 ? " " : ""}
              </span>
            </span>
          ))}
        </React.Fragment>
      ))}
    </Tag>
  )
}

/** Simple fade-and-rise for blocks that are not split into words. */
export function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const ref = React.useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from(ref.current, {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: "power2.out",
        delay,
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      })
    },
    { scope: ref }
  )

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  )
}
