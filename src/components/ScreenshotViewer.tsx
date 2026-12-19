import { useEffect } from "react"
import { createPortal } from "react-dom"
import type { Screenshot } from "../data/projects"

type ScreenshotViewerProps = {
  screenshots: Screenshot[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

// A full-screen popup ("lightbox") that shows one screenshot at a time.
function ScreenshotViewer({ screenshots, index, onChange, onClose }: ScreenshotViewerProps) {
  const shot = screenshots[index]
  const count = screenshots.length

  // % count wraps around: after the last image comes the first again
  const showPrevious = () => onChange((index - 1 + count) % count)
  const showNext = () => onChange((index + 1) % count)

  // Keyboard support: Escape closes, arrow keys switch images
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
      if (event.key === "ArrowLeft") onChange((index - 1 + count) % count)
      if (event.key === "ArrowRight") onChange((index + 1) % count)
    }
    window.addEventListener("keydown", handleKey)
    // Cleanup: remove the listener when the viewer closes
    return () => window.removeEventListener("keydown", handleKey)
  }, [index, count, onChange, onClose])

  // createPortal draws the viewer directly inside <body>, outside the card.
  // The card's hover animation would otherwise trap a "fixed" element inside it.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={shot.caption}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1728]/95 p-4"
    >
      {/* stopPropagation: clicks on the image area shouldn't close the viewer */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-full flex-col items-center"
      >
        <img
          src={shot.src}
          alt={shot.alt}
          className="max-h-[70vh] w-auto rounded-2xl border-4 border-[#284157]"
        />

        <p className="mt-4 text-center text-[#F8FAFC]">{shot.caption}</p>
        <p className="mt-1 text-sm text-[#94AFC4]">
          {index + 1} / {count}
        </p>

        <div className="mt-4 flex gap-3">
          <button
            onClick={showPrevious}
            className="rounded-md border border-[#284157] px-4 py-2 text-sm transition hover:border-[#46D9C0]"
          >
            ← Previous
          </button>
          <button
            onClick={onClose}
            className="rounded-md bg-[#46D9C0] px-4 py-2 text-sm font-semibold text-[#0B1728] transition hover:bg-[#78EBD8]"
          >
            Close
          </button>
          <button
            onClick={showNext}
            className="rounded-md border border-[#284157] px-4 py-2 text-sm transition hover:border-[#46D9C0]"
          >
            Next →
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default ScreenshotViewer
