import { useState } from 'react'
import { engineeringPrinciples } from '../../data/portfolio.js'
import PrincipleCard from '../common/PrincipleCard.jsx'

export default function EngineeringPrinciples() {
  const [isPaused, setIsPaused] = useState(false)

  return (
    <section
      id="reports"
      className="py-24 bg-neo-black border-t-4 border-black overflow-hidden relative scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-16">
          <div className="flex items-center gap-2 bg-white/5 border-2 border-white/10 p-3 sm:p-4 inline-flex shadow-hard shadow-neo-blue/20 max-w-full">
            <div aria-hidden="true" className="flex gap-2 shrink-0">
              <div className="h-3 w-3 bg-red-500 rounded-full border border-black" />
              <div className="h-3 w-3 bg-yellow-500 rounded-full border border-black" />
              <div className="h-3 w-3 bg-green-500 rounded-full border border-black" />
            </div>
            <h2 className="font-mono text-white text-[11px] sm:text-xl font-bold ml-1 sm:ml-4 tracking-tighter whitespace-nowrap">
              ENGINEERING_PRINCIPLES.txt
            </h2>
            <div className="ml-2 sm:ml-8 px-2 bg-neo-blue text-black text-[10px] font-black uppercase shrink-0">
              DEV_NOTES
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            aria-label={isPaused ? 'Resume principles marquee' : 'Pause principles marquee'}
            className="font-mono text-xs font-bold uppercase px-3 py-2 border-2 border-white/20 bg-white/5 text-white hover:border-neo-blue hover:text-neo-blue transition-colors cursor-hover"
          >
            <i className={isPaused ? 'ri-play-fill mr-1' : 'ri-pause-fill mr-1'} aria-hidden="true" />
            {isPaused ? 'RESUME' : 'PAUSE'}
          </button>
        </div>
      </div>

      <div className="marquee-container group cursor-hover">
        <div
          className="marquee-content flex gap-8 py-12 px-4 select-none"
          style={isPaused ? { animationPlayState: 'paused' } : undefined}
        >
          {/* Original Set */}
          <div className="flex gap-8 shrink-0">
            {engineeringPrinciples.map((item) => (
              <PrincipleCard key={item.id} item={item} />
            ))}
          </div>

          {/* Identical Duplicate Set for Seamless Loop (hidden from screen readers) */}
          <div aria-hidden="true" className="flex gap-8 shrink-0">
            {engineeringPrinciples.map((item) => (
              <PrincipleCard key={`${item.id}-dup`} item={item} isDuplicate />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
