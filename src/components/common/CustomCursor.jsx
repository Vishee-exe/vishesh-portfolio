import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR =
  '.cursor-hover, a, button, [role="button"], [tabindex]:not([tabindex="-1"])'
const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"], [contenteditable=""]'

function shouldEnableCustomCursor() {
  if (typeof window === 'undefined') return false
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const isDesktopWidth = window.innerWidth >= 1024
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return hasFinePointer && isDesktopWidth && !prefersReduced
}

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const [enabled, setEnabled] = useState(shouldEnableCustomCursor)

  useEffect(() => {
    const syncAvailability = () => setEnabled(shouldEnableCustomCursor())
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    window.addEventListener('resize', syncAvailability, { passive: true })
    hoverQuery.addEventListener?.('change', syncAvailability)
    motionQuery.addEventListener?.('change', syncAvailability)

    return () => {
      window.removeEventListener('resize', syncAvailability)
      hoverQuery.removeEventListener?.('change', syncAvailability)
      motionQuery.removeEventListener?.('change', syncAvailability)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor')
      return undefined
    }

    const cursorEl = cursorRef.current
    if (!cursorEl) return undefined

    document.documentElement.classList.add('has-custom-cursor')

    let rafId = 0
    let posX = -100
    let posY = -100
    let isPointerInside = false
    let currentHovered = false

    const setHoverStyle = (isHovering) => {
      if (currentHovered === isHovering) return
      currentHovered = isHovering
      if (isHovering) {
        cursorEl.style.width = '60px'
        cursorEl.style.height = '60px'
        cursorEl.style.backgroundColor = '#FBFF48'
        cursorEl.style.mixBlendMode = 'normal'
      } else {
        cursorEl.style.width = '24px'
        cursorEl.style.height = '24px'
        cursorEl.style.backgroundColor = '#FFFFFF'
        cursorEl.style.mixBlendMode = 'difference'
      }
    }

    const syncCursorAtPoint = () => {
      rafId = 0
      if (!isPointerInside) return

      cursorEl.style.transform = `translate3d(${posX}px, ${posY}px, 0) translate(-50%, -50%)`

      const target = document.elementFromPoint(posX, posY)
      if (!(target instanceof Element)) {
        setHoverStyle(false)
        cursorEl.style.opacity = '1'
        return
      }

      if (target.closest(TEXT_INPUT_SELECTOR)) {
        cursorEl.style.opacity = '0'
        setHoverStyle(false)
        return
      }

      cursorEl.style.opacity = '1'
      setHoverStyle(Boolean(target.closest(INTERACTIVE_SELECTOR)))
    }

    const scheduleSync = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncCursorAtPoint)
      }
    }

    const handleMouseMove = (e) => {
      posX = e.clientX
      posY = e.clientY
      isPointerInside = true
      scheduleSync()
    }

    const handleScroll = () => {
      if (!isPointerInside) return
      scheduleSync()
    }

    const hideAndResetCursor = () => {
      isPointerInside = false
      cursorEl.style.opacity = '0'
      setHoverStyle(false)
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        hideAndResetCursor()
      }
    }

    document.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('mouseleave', hideAndResetCursor)
    window.addEventListener('blur', hideAndResetCursor)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      document.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('mouseleave', hideAndResetCursor)
      window.removeEventListener('blur', hideAndResetCursor)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      id="cursor"
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-6 h-6 bg-white rounded-full pointer-events-none z-[9999]"
      style={{
        opacity: 0,
        mixBlendMode: 'difference',
        transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
        transition: 'width 0.2s, height 0.2s, background-color 0.2s',
      }}
    />
  )
}
