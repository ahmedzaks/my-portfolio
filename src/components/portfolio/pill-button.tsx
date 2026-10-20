import { cn } from "@/lib/utils"

/**
 * White pill CTA. On hover the leading dot floods the pill in ink and the
 * label rolls up to a white copy of itself. Renders a link with `href`,
 * otherwise a button.
 */
export function PillButton({
  children,
  href,
  onClick,
  className,
  mobileLabel,
}: {
  children: string
  href?: string
  onClick?: () => void
  className?: string
  /** Shorter label for phones, where the header is tight. */
  mobileLabel?: string
}) {
  const label = mobileLabel ? (
    <>
      <span className="max-md:hidden">{children}</span>
      <span className="md:hidden">{mobileLabel}</span>
    </>
  ) : (
    children
  )

  const classes = cn(
    "group relative inline-flex h-[3.5vw] min-h-11 w-fit items-center gap-[0.9vw] overflow-hidden rounded-full border border-white/20 bg-white px-[2vw] whitespace-nowrap text-ink",
    "max-[1025px]:h-[8vw] max-[1025px]:gap-[1.6vw] max-[1025px]:px-[3.5vw] max-md:h-[12vw] max-md:gap-[2.4vw] max-md:px-[5vw]",
    className
  )

  const content = (
    <>
      <span aria-hidden className="relative z-10 size-[0.5vw] min-h-1.5 min-w-1.5 shrink-0 max-[1025px]:size-[1.5vw] max-md:size-[2.3vw]">
        <span className="absolute inset-0 rounded-full bg-ink transition-transform duration-500 ease-in-out-circ group-hover:scale-[60] motion-reduce:transition-none" />
      </span>
      <span className="relative z-20 block h-[1.3em] overflow-hidden text-[1.15vw] leading-[1.3] max-[1025px]:text-[3vw] max-md:text-[4.2vw]">
        <span className="block transition-transform duration-500 ease-in-out-circ group-hover:-translate-y-full motion-reduce:transition-none">
          {label}
        </span>
        <span aria-hidden className="absolute top-full left-0 block text-white transition-transform duration-500 ease-in-out-circ group-hover:-translate-y-full motion-reduce:transition-none">
          {label}
        </span>
      </span>
      <span aria-hidden className="block w-[0.5vw] shrink-0 max-[1025px]:w-[1.5vw] max-md:w-[2.3vw]" />
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  )
}
