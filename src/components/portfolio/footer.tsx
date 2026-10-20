import * as React from "react"
import { siGithub } from "simple-icons"

import { site } from "@/content/site"
import { gsap, useGSAP, prefersReducedMotion, DESKTOP } from "@/lib/gsap"
import { useOpenCv } from "./cv-dialog"
import { PillButton } from "./pill-button"

/** 24×24 icon paths. LinkedIn is not in simple-icons, so it is drawn here. */
const SOCIAL_ICONS: Record<string, string> = {
  github: siGithub.path,
  linkedin:
    "M4 2.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM2 9h4v13H2V9Zm7 0h3.8v1.8h.1c.5-1 1.8-2.1 3.8-2.1 4.1 0 4.8 2.7 4.8 6.2V22h-4v-6.3c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V22H9V9Z",
}

export function Footer() {
  const footer = React.useRef<HTMLElement>(null)
  const panel = React.useRef<HTMLDivElement>(null)
  const openCv = useOpenCv()

  useGSAP(
    () => {
      if (prefersReducedMotion() || !window.matchMedia(DESKTOP).matches) return
      gsap.fromTo(
        panel.current,
        { yPercent: 20 },
        { yPercent: 0, ease: "power1.out", scrollTrigger: { trigger: footer.current, start: "top 60%", end: "bottom bottom", scrub: true } }
      )
    },
    { scope: footer }
  )

  return (
    <footer ref={footer} id="contact" className="relative overflow-hidden bg-ink px-[4vw] pt-[10vw] max-[1025px]:px-[5vw] max-md:pt-[20vw]">
      {/* Flame glow rising from the bottom edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[85%]"
        style={{
          background:
            "radial-gradient(75% 65% at 50% 100%, #ff8a2a 0%, #f16b0d 22%, rgb(230 20 22 / 0.85) 45%, rgb(122 28 8 / 0.5) 65%, rgb(7 7 7 / 0) 85%)",
        }}
      />

      <div ref={panel} className="relative z-[1]">
        <div className="flex flex-col justify-between gap-20 rounded-4xl border border-white/30 bg-black/5 p-12 backdrop-blur-2xl max-[1025px]:items-center max-[1025px]:gap-10 max-[1025px]:px-8 max-[1025px]:py-14 max-md:gap-8 max-md:px-6">
          <div className="flex items-start justify-between gap-24 max-[1025px]:flex-col-reverse max-[1025px]:items-center max-[1025px]:gap-10 max-md:gap-16">
            <p className="text-[6vw] leading-none font-medium tracking-tighter whitespace-nowrap max-[1025px]:text-[10vw] max-md:text-[13vw]">
              {site.name}
              <span className="text-flame">.</span>
            </p>
            <div className="flex flex-col items-end gap-[2vw] max-[1025px]:items-center max-[1025px]:text-center max-md:gap-[7vw]">
              <p className="w-[75%] text-end text-[3.4vw] leading-[1.15] max-[1025px]:w-full max-[1025px]:text-center max-[1025px]:text-[5vw] max-md:text-[7.5vw]">
                {site.footer.cta}
              </p>
              <PillButton onClick={openCv}>Download my CV</PillButton>
            </div>
          </div>

          <div className="flex w-full items-end justify-between gap-36 max-[1025px]:flex-col max-[1025px]:items-center max-[1025px]:gap-10 max-[1025px]:text-center">
            <div>
              <h2 className="mb-5 text-[1.25vw] uppercase max-[1025px]:text-[2.4vw] max-md:text-[4vw]">Reach Out</h2>
              <ul className="space-y-2 text-[1.25vw] max-[1025px]:text-[2.4vw] max-md:text-[4vw]">
                {site.phone && (
                  <li>
                    <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="link-wipe">
                      {site.phone}
                    </a>
                  </li>
                )}
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className="link-wipe">
                      {site.email}
                    </a>
                  </li>
                )}
                <li>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link-wipe">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className="link-wipe">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>

            <ul className="flex gap-4">
              {site.footer.socials.map((s) => {
                const icon = SOCIAL_ICONS[s.icon]
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="group relative isolate block overflow-hidden rounded-full border bg-white/5 p-3 transition-transform duration-300 ease-in-out hover:scale-95"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-white transition-colors duration-300 group-hover:fill-ink">
                        <path d={icon} />
                      </svg>
                      <span aria-hidden className="absolute inset-0 -z-10 scale-0 rounded-full bg-white transition-transform duration-300 ease-in-out group-hover:scale-100" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="flex justify-between py-8 pt-12 text-lg max-md:flex-col max-md:gap-2 max-md:py-6 max-md:pt-8 max-md:text-center max-md:text-sm">
          <p>
            © {site.year} {site.name}
          </p>
          <p>{site.role}</p>
        </div>
      </div>
    </footer>
  )
}
