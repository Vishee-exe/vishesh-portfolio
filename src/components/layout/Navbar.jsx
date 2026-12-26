import { useEffect, useRef, useState } from 'react'
import { navigation } from '../../data/portfolio.js'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState(null)
  const navRef = useRef(null)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const sectionIds = navigation.links
      .map((link) => link.href.replace('#', ''))
      .filter(Boolean)
    const activeSet = new Set()

    const pickActiveSection = () => {
      const visible = sectionIds.filter((id) => activeSet.has(id))
      const nextHref = visible.length > 0 ? `#${visible[0]}` : null
      setActiveHref((prev) => (prev === nextHref ? prev : nextHref))
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeSet.add(entry.target.id)
          } else {
            activeSet.delete(entry.target.id)
          }
        })
        pickActiveSection()
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const handlePointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('touchstart', handlePointerDown, { passive: true })

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('touchstart', handlePointerDown)
    }
  }, [isMenuOpen])

  const handleLinkClick = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav
      ref={navRef}
      aria-label="Primary Navigation"
      className="fixed top-0 w-full z-50 px-4 py-4 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center pointer-events-auto">
        <a
          href="#"
          className="bg-neo-white border-2 border-black px-4 py-1 text-2xl font-black shadow-hard hover:bg-neo-yellow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none cursor-hover"
        >
          {navigation.brand}
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-4 bg-white border-2 border-black p-2 shadow-hard">
          {navigation.links.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={
                  link.isCta
                    ? `px-3 py-1 font-mono font-bold text-sm bg-neo-yellow border border-black hover:bg-neo-pink transition-colors cursor-hover${
                        isActive ? ' underline decoration-2 underline-offset-4' : ''
                      }`
                    : `px-3 py-1 font-mono font-bold text-sm border transition-colors cursor-hover ${
                        isActive
                          ? 'bg-neo-yellow text-black border-black'
                          : 'border-transparent hover:bg-black hover:text-white'
                      }`
                }
              >
                {link.label}
              </a>
            )
          })}
        </div>

        {/* Mobile Menu Toggle (Intentional usability fix for < 768px) */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center bg-white border-2 border-black px-3 py-1.5 font-mono font-bold text-sm shadow-hard hover:bg-neo-yellow transition-all cursor-hover"
        >
          <i className={isMenuOpen ? 'ri-close-line text-xl' : 'ri-menu-line text-xl'} aria-hidden="true" />
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen ? (
        <div
          id="mobile-navigation"
          className="md:hidden max-w-7xl mx-auto mt-3 bg-white border-2 border-black p-3 shadow-hard pointer-events-auto flex flex-col gap-2"
        >
          {navigation.links.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                aria-current={isActive ? 'location' : undefined}
                className={
                  link.isCta
                    ? `px-3 py-2 font-mono font-bold text-sm bg-neo-yellow border border-black hover:bg-neo-pink transition-colors text-center cursor-hover${
                        isActive ? ' underline decoration-2 underline-offset-4' : ''
                      }`
                    : `px-3 py-2 font-mono font-bold text-sm border transition-colors cursor-hover ${
                        isActive
                          ? 'bg-neo-yellow text-black border-black'
                          : 'border-transparent hover:bg-black hover:text-white'
                      }`
                }
              >
                {link.label}
              </a>
            )
          })}
        </div>
      ) : null}
    </nav>
  )
}
