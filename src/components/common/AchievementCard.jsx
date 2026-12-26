import { useState } from 'react'

export default function AchievementCard({ achievement }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <a
      href={achievement.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="border-4 border-white/20 bg-black p-4 sm:p-5 shadow-[6px_6px_0_rgba(0,0,0,1)] hover:-translate-y-1 hover:border-neo-green hover:shadow-[8px_8px_0_rgba(51,255,87,0.35)] focus-visible:outline-neo-green transition-all duration-200 motion-reduce:transform-none motion-reduce:transition-none cursor-hover group flex items-center gap-4"
    >
      <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 bg-neo-black border-2 border-white/15 flex items-center justify-center p-1.5 overflow-hidden">
        {!imgFailed && achievement.image ? (
          <picture className="w-full h-full">
            <source
              srcSet={achievement.image.replace(/\.(png|jpe?g)$/i, '.webp')}
              type="image/webp"
            />
            <img
              src={achievement.image}
              alt={achievement.imageAlt}
              width={296}
              height={296}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200 motion-reduce:transform-none motion-reduce:transition-none"
            />
          </picture>
        ) : (
          <i className="ri-award-fill text-3xl text-neo-green" aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-mono text-[10px] font-bold text-neo-green uppercase tracking-widest">
            {achievement.identifier}
          </span>
          <i
            className="ri-external-link-line text-sm text-white/50 group-hover:text-neo-green transition-colors shrink-0"
            aria-hidden="true"
          />
        </div>

        <h4 className="text-lg font-black text-white uppercase leading-tight group-hover:text-neo-green transition-colors">
          {achievement.name}
        </h4>

        <p className="font-mono text-xs text-gray-400 mt-1 leading-relaxed">
          {achievement.description}
        </p>

        {achievement.unlockedDate ? (
          <p className="font-mono text-[10px] text-white/60 uppercase mt-2">
            Unlocked: {achievement.unlockedDate}
          </p>
        ) : null}
      </div>
    </a>
  )
}
