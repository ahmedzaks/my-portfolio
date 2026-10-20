import * as React from "react"
import { Download, X } from "lucide-react"

import { site } from "@/content/site"
import { cn } from "@/lib/utils"
import { useLenis } from "./smooth-scroll"

const CvContext = React.createContext<() => void>(() => {})

/** Opens the CV preview from anywhere on the page. */
export function useOpenCv() {
  return React.useContext(CvContext)
}

/**
 * CV preview: pages render as images (reliable on every device, unlike
 * embedded PDFs on mobile) with a download link to the real PDF.
 */
export function CvProvider({ children }: { children: React.ReactNode }) {
  const dialog = React.useRef<HTMLDialogElement>(null)
  const [open, setOpen] = React.useState(false)
  const lenis = useLenis()

  const show = React.useCallback(() => {
    dialog.current?.showModal()
    setOpen(true)
  }, [])

  const close = React.useCallback(() => dialog.current?.close(), [])

  // Freeze the page behind the modal.
  React.useEffect(() => {
    if (!open) return
    lenis?.stop()
    document.documentElement.style.overflow = "hidden"
    return () => {
      lenis?.start()
      document.documentElement.style.overflow = ""
    }
  }, [open, lenis])

  return (
    <CvContext.Provider value={show}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="cv-title"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && close()}
        className={cn(
          "m-auto h-[92dvh] max-h-none w-[min(920px,94vw)] max-w-none overflow-hidden rounded-2xl border border-white/15 bg-coal p-0 text-white shadow-2xl",
          "backdrop:bg-ink/80 backdrop:backdrop-blur-md",
          open && "animate-in fade-in-0 zoom-in-95 duration-300"
        )}
      >
        <div className="flex h-full flex-col">
          <header className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 py-4 max-md:px-4">
            <div className="min-w-0">
              <h2 id="cv-title" className="truncate text-lg leading-tight">
                {site.fullName}
                <span className="text-flame">.</span>
              </h2>
              <p className="text-sm text-white/60">Curriculum Vitae · PDF · {site.cv.pages.length} pages</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <a
                href={site.cv.pdf}
                download={site.cv.fileName}
                className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-flame px-5 text-sm font-medium text-white max-md:px-4"
              >
                <Download className="size-4" aria-hidden />
                <span>Download<span className="max-md:hidden"> PDF</span></span>
              </a>
              <button
                type="button"
                onClick={close}
                aria-label="Close CV preview"
                className="group relative flex size-11 items-center justify-center overflow-hidden rounded-full border border-white/20 text-white/80 transition-colors hover:text-white"
              >
                <span aria-hidden className="absolute inset-0 scale-0 rounded-full bg-flame transition-transform duration-300 ease-in-out group-hover:scale-100" />
                <X className="relative size-5" />
              </button>
            </div>
          </header>

          <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain bg-ink/60 p-6 max-md:p-3">
            <div className="mx-auto flex max-w-[760px] flex-col gap-6 max-md:gap-3">
              {site.cv.pages.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`CV page ${i + 1} of ${site.cv.pages.length}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  width={1588}
                  height={2246}
                  className="h-auto w-full rounded-md shadow-[0_20px_60px_rgb(0_0_0/0.5)]"
                />
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </CvContext.Provider>
  )
}
