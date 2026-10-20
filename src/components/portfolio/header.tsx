import * as React from "react"

import { site } from "@/content/site"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { cn } from "@/lib/utils"
import { useOpenCv } from "./cv-dialog"
import { PillButton } from "./pill-button"

export function Header() {
  const ref = React.useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = React.useState(false)
  const openCv = useOpenCv()

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useGSAP(() => {
    if (prefersReducedMotion()) {
      gsap.set(ref.current, { opacity: 1 })
      return
    }
    // Enters after the hero intro has played.
    gsap.fromTo(ref.current, { yPercent: -50, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 1.8 })
  })

  return (
    <header
      ref={ref}
      className={cn(
        "fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[4vw] py-[1.5vw] opacity-0 transition-[backdrop-filter,background-color] duration-500 ease-out",
        "max-[1025px]:px-[5vw] max-[1025px]:py-[3vw] max-md:py-4",
        scrolled && "backdrop-blur-md"
      )}
    >
      <a href="#hero" className="text-[1.6vw] leading-none font-medium tracking-tight max-[1025px]:text-[3.5vw] max-md:text-[5.5vw]">
        {site.name}
        <span className="text-flame">.</span>
      </a>
      <PillButton onClick={openCv} mobileLabel="My CV" className="shrink-0">
        Download my CV
      </PillButton>
    </header>
  )
}
