import * as React from "react"

import { site } from "@/content/site"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { Artwork } from "./artwork"
import { RevealText } from "./reveal-text"

export function Awards() {
  const section = React.useRef<HTMLElement>(null)
  const preview = React.useRef<HTMLDivElement>(null)
  const frames = React.useRef<(HTMLDivElement | null)[]>([])
  const active = React.useRef(-1)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.utils.toArray<HTMLElement>(".award-rule").forEach((rule) => {
        gsap.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power2.inOut", scrollTrigger: { trigger: rule, start: "top 85%", once: true } })
      })
    },
    { scope: section }
  )

  // Floating preview that tracks the cursor vertically on desktop.
  const followY = React.useRef<((v: number) => void) | null>(null)
  useGSAP(() => {
    followY.current = gsap.quickTo(preview.current, "y", { duration: 0.6, ease: "power3.out" })
  })

  const show = (i: number, e: React.MouseEvent) => {
    if (prefersReducedMotion()) return
    const box = section.current!.getBoundingClientRect()
    followY.current?.(e.clientY - box.top - (preview.current?.offsetHeight ?? 0) / 2)
    if (active.current === i) return
    gsap.to(preview.current, { opacity: 1, duration: 0.3 })
    frames.current.forEach((f, idx) => gsap.to(f, { opacity: idx === i ? 1 : 0, scale: idx === i ? 1 : 1.05, duration: 0.5, ease: "power2.out" }))
    active.current = i
  }

  const hide = () => {
    gsap.to(preview.current, { opacity: 0, duration: 0.3 })
    active.current = -1
  }

  return (
    <section ref={section} id="awards" className="relative w-screen bg-ink py-[7vw]">
      <div className="px-[4vw] max-[1025px]:px-[5vw]" onMouseLeave={hide}>
        <RevealText as="h2" className="mb-[4vw] text-[5.5vw] leading-[1.15] max-[1025px]:text-[7vw] max-md:text-[9vw]">
          {site.credentials.title.join("\n")}
        </RevealText>

        <ul>
          {site.credentials.items.map((a, i) => (
            <li key={`${a.title}-${i}`} onMouseMove={(e) => show(i, e)}>
              <div className="relative py-8">
                <h3 className="text-[1.8vw] max-[1025px]:text-[3.4vw] max-md:text-[5.5vw]">{a.title}</h3>
                <p className="mt-3 text-[1.25vw] tracking-wide text-white/40 uppercase max-[1025px]:text-[2.2vw] max-md:text-[3.6vw]">{a.meta}</p>
                {a.links && (
                  <p className="relative z-[2] mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[1vw] text-flame max-[1025px]:text-[2.2vw] max-md:text-[3.6vw]">
                    {a.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link-wipe">
                        {l.label} ↗
                      </a>
                    ))}
                  </p>
                )}
              </div>
              <div className="award-rule origin-left">
                <ElasticLine />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div
        ref={preview}
        aria-hidden
        className="pointer-events-none absolute top-0 right-[10%] h-[22vw] w-[40vw] overflow-hidden rounded-lg bg-ink opacity-0 shadow-2xl will-change-transform max-[1025px]:hidden"
      >
        {site.credentials.items.map((c, i) => (
          <div
            key={c.title}
            ref={(el) => {
              frames.current[i] = el
            }}
            className="absolute inset-0 opacity-0"
          >
            <Artwork title={c.title} image={c.image} index={i} />
          </div>
        ))}
      </div>
    </section>
  )
}

/** A hairline that bends toward the cursor and springs back when released. */
function ElasticLine() {
  const svg = React.useRef<SVGSVGElement>(null)
  const path = React.useRef<SVGPathElement>(null)
  const ctrl = React.useRef({ x: 0, y: 50 })

  const draw = () => {
    const w = svg.current?.clientWidth ?? 0
    path.current?.setAttribute("d", `M0,50 Q${ctrl.current.x},${ctrl.current.y} ${w},50`)
  }

  React.useEffect(() => {
    draw()
    window.addEventListener("resize", draw)
    return () => window.removeEventListener("resize", draw)
  }, [])

  const onMove = (e: React.MouseEvent) => {
    if (prefersReducedMotion()) return
    const r = svg.current!.getBoundingClientRect()
    gsap.killTweensOf(ctrl.current)
    ctrl.current.x = e.clientX - r.left
    ctrl.current.y = e.clientY - r.top
    draw()
  }

  const onLeave = () => {
    gsap.to(ctrl.current, { y: 50, duration: 1.4, ease: "elastic.out(1.2, 0.2)", onUpdate: draw })
  }

  return (
    <div className="relative h-px w-full">
      <svg ref={svg} aria-hidden className="pointer-events-none absolute top-[-50px] h-[100px] w-full overflow-visible">
        <path ref={path} className="fill-none stroke-white/25" strokeWidth={1} />
      </svg>
      {/* Hit area: grows on hover so the line can be pulled further. */}
      <span onMouseMove={onMove} onMouseLeave={onLeave} className="absolute top-[-20px] z-[1] block h-10 w-full hover:top-[-75px] hover:h-[150px]" />
    </div>
  )
}
