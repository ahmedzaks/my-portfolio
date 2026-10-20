import { cn } from "@/lib/utils"

/** Warm gradient compositions used until real project images are added. */
const PALETTES = [
  "radial-gradient(70% 90% at 20% 20%, #f16b0d 0%, transparent 60%), radial-gradient(60% 80% at 85% 85%, #e61416 0%, transparent 60%), #1c0e08",
  "radial-gradient(80% 70% at 80% 10%, #f4efe9 0%, transparent 55%), radial-gradient(70% 80% at 10% 90%, #f16b0d 0%, transparent 60%), #2a1108",
  "radial-gradient(60% 60% at 50% 50%, #ff6b00 0%, transparent 70%), linear-gradient(135deg, #070707 0%, #3a1406 100%)",
  "linear-gradient(160deg, #f4efe9 0%, #f0a36a 45%, #c0300a 100%)",
]

type ArtworkProps = {
  title: string
  index: number
  image?: string
  className?: string
  /** Show the project label over the placeholder. */
  label?: boolean
  /** Build progress (0–100) shown on the placeholder for unreleased work. */
  progress?: number
}

export function Artwork({ title, index, image, className, label = true, progress }: ArtworkProps) {
  if (image) {
    return (
      <img
        src={image}
        alt={title}
        loading="lazy"
        draggable={false}
        className={cn("h-full w-full object-cover select-none", className)}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={`${title} preview`}
      className={cn("relative flex h-full w-full items-end overflow-hidden p-[1.5vw]", className)}
      style={{ background: PALETTES[index % PALETTES.length] }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-25 mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgb(255 255 255 / 0.15) 0 1px, transparent 1px 6vw)",
        }}
      />
      {progress !== undefined && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-[1.5vw] p-[3vw] text-center">
          <span className="text-[4vw] leading-none font-medium tracking-tight max-[1025px]:text-[8vw]">{title}</span>
          <span className="text-[clamp(0.75rem,1vw,1rem)] tracking-[0.2em] text-white/80 uppercase">In development · Launching soon</span>
          <span className="relative h-1 w-[40%] overflow-hidden rounded-full bg-white/20">
            <span className="absolute inset-y-0 left-0 rounded-full bg-white" style={{ width: `${progress}%` }} />
          </span>
          <span className="text-[clamp(0.75rem,1vw,1rem)] text-white/80">{progress}% complete</span>
        </div>
      )}
      {label && (
        <span className="relative text-[clamp(0.75rem,1vw,1rem)] tracking-[0.2em] text-white/80 uppercase">
          {String(index + 1).padStart(2, "0")} — {title}
        </span>
      )}
    </div>
  )
}
