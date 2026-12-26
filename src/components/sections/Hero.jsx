import { assets, hero } from '../../data/portfolio.js'
import NeoButton from '../common/NeoButton.jsx'

export default function Hero() {
  const titleWords = hero.title.split(' ')
  const lastWord = titleWords.pop()
  const firstLine = titleWords.join(' ')
  const isResumeAvailable = assets.resume.available

  return (
    <section
      id="top"
      className="min-h-screen flex flex-col justify-center items-center px-4 pt-20 relative overflow-hidden border-b-4 border-black"
    >
      {/* Decorative Elements matching Reference rendered appearance (Tailwind v3 bounce overrides rotate-12) */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-[10%] w-16 h-16 bg-neo-blue border-4 border-black shadow-hard animate-bounce hidden lg:block"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/3 right-[10%] w-24 h-24 bg-neo-pink rounded-full border-4 border-black shadow-hard hidden lg:block animate-pulse"
      />
      <div
        aria-hidden="true"
        className="absolute top-20 right-20 text-9xl opacity-5 font-black select-none pointer-events-none"
      >
        CODE
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 text-center max-w-5xl">
        <div className="inline-block bg-neo-white border-2 border-black px-4 py-1 mb-6 shadow-hard">
          <span aria-hidden="true" className="font-mono font-bold text-neo-green bg-black px-2 mr-2">
            ●
          </span>
          <span className="font-mono font-bold">{hero.statusLabel}</span>
        </div>

        <h1 className="text-[13vw] md:text-[10vw] leading-[0.8] font-black uppercase tracking-tighter mb-6 mix-blend-darken">
          {firstLine}
          <br />
          <span className="text-white text-stroke-black">{lastWord}</span>
        </h1>

        <p className="font-mono text-lg md:text-2xl max-w-2xl mx-auto mb-10 bg-neo-yellow border-2 border-black p-4 shadow-hard">
          {hero.description}
          <br />
          <b>{hero.techStack}</b>
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6">
          <NeoButton
            variant="primary"
            href={hero.primaryCta.href}
            className="px-10 py-5 text-xl"
          >
            {hero.primaryCta.label}
          </NeoButton>

          {isResumeAvailable ? (
            <NeoButton
              variant="secondary"
              href={assets.resume.path}
              download="Vishesh_Mani_Tripathi_Resume.pdf"
              className="px-10 py-5 text-xl"
            >
              <i className="ri-download-line" aria-hidden="true" />
              {hero.secondaryCta.label}
            </NeoButton>
          ) : (
            <button
              type="button"
              aria-disabled="true"
              title="Resume PDF pending upload"
              className="neo-btn inline-flex items-center justify-center gap-2 bg-neo-white text-black px-10 py-5 text-xl opacity-80 cursor-not-allowed"
            >
              <i className="ri-download-line" aria-hidden="true" />
              {hero.secondaryCta.label}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
