import { Suspense, lazy } from 'react'
import CustomCursor from './components/common/CustomCursor.jsx'
import ScrollProgressBar from './components/common/ScrollProgressBar.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import Marquee from './components/common/Marquee.jsx'
import About from './components/sections/About.jsx'
import Skills from './components/sections/Skills.jsx'
import Experience from './components/sections/Experience.jsx'
import CodingStats from './components/sections/CodingStats.jsx'
import Projects from './components/sections/Projects.jsx'
import EngineeringPrinciples from './components/sections/EngineeringPrinciples.jsx'
import Contact from './components/sections/Contact.jsx'
import { hero } from './data/portfolio.js'

const DevDesignSystemPreview = import.meta.env.DEV
  ? lazy(() => import('./components/dev/DesignSystemPreview.jsx'))
  : null

function isDesignPreviewMode() {
  if (!import.meta.env.DEV) return false
  const params = new URLSearchParams(window.location.search)
  return params.get('preview') === 'design'
}

export default function App() {
  if (isDesignPreviewMode() && DevDesignSystemPreview) {
    return (
      <Suspense fallback={null}>
        <DevDesignSystemPreview />
      </Suspense>
    )
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-neo-yellow focus:text-black focus:border-4 focus:border-black focus:px-4 focus:py-2 focus:font-mono focus:font-bold focus:text-sm focus:shadow-hard"
      >
        Skip to main content
      </a>
      <CustomCursor />
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Marquee text={hero.marqueeText} />
        <About />
        <Skills />
        <Experience />
        <CodingStats />
        <Projects />
        <EngineeringPrinciples />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
