import AchievementCard from './AchievementCard.jsx'
import useScrollReveal from '../../hooks/useScrollReveal.js'

export default function GitHubAchievements({ achievements = [] }) {
  const [revealRef, isVisible] = useScrollReveal()

  const enabledAchievements = achievements
    .filter((item) => item && item.enabled)
    .sort((a, b) => a.displayOrder - b.displayOrder)

  if (enabledAchievements.length === 0) return null

  return (
    <div
      ref={revealRef}
      className={`reveal mt-8 border-4 border-white/20 bg-black p-6 shadow-[8px_8px_0_rgba(0,0,0,1)] ${
        isVisible ? 'active' : ''
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b border-white/15">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-neo-green border-2 border-white flex items-center justify-center shrink-0">
            <i className="ri-medal-line text-base text-black" aria-hidden="true" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
            GITHUB_ACHIEVEMENTS
          </h3>
        </div>
        <span className="font-mono text-xs font-bold text-neo-green uppercase tracking-wider">
          {'///'} UNLOCKED ({enabledAchievements.length})
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {enabledAchievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
      </div>
    </div>
  )
}
