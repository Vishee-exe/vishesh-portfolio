import { useEffect } from 'react'

/**
 * Updates a progress bar DOM node's `transform: scaleX(0..1)` via rAF
 * on scroll, window resize, and document height changes (ResizeObserver)
 * without causing React re-renders.
 */
export default function useScrollProgress(barRef) {
  useEffect(() => {
    const node = barRef.current
    if (!node) return undefined

    let rafId = 0

    const updateProgress = () => {
      rafId = 0
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0
      const maxScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0
      node.style.transform = `scaleX(${ratio})`
    }

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    let resizeObserver = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleUpdate)
      resizeObserver.observe(document.documentElement)
    }

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (resizeObserver) resizeObserver.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [barRef])
}
