import { useEffect, useRef, useState } from 'react'

/**
 * Reusable IntersectionObserver hook for `.reveal` / `.reveal.active` animations.
 * Respects `prefers-reduced-motion: reduce` and disconnects cleanly on unmount.
 */
export default function useScrollReveal(threshold = 0.1) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (typeof IntersectionObserver === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (isVisible) return undefined
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [isVisible, threshold])

  return [ref, isVisible]
}
