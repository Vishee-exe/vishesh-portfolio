/**
 * Single terminal-style skill cell inside the TECH_STACK grid.
 * Preserves instant duration-0 hover flip and supports keyboard focus.
 */
export default function SkillCell({ skill }) {
  const focusBg = skill.hoverBg.replace('hover:', 'focus:')

  return (
    <div
      tabIndex={0}
      aria-label={`${skill.name} — ${skill.category}${skill.isLearning ? ' (Currently Learning)' : ''}`}
      className={`group w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/6 xl:w-[12.5%] h-24 border-r-2 border-b-2 border-white/20 bg-neo-black ${skill.hoverBg} ${focusBg} transition-all duration-0 hover:z-10 focus:z-10 relative cursor-hover flex flex-col items-center justify-center p-2 focus:outline-none`}
    >
      <div className="text-neo-green group-hover:text-black group-focus:text-black font-mono text-[11px] sm:text-xs mb-1 opacity-85 text-center leading-none">
        &gt;_ {skill.category}
      </div>
      <div className="text-white group-hover:text-black group-focus:text-black font-black font-display text-lg sm:text-xl uppercase text-center leading-tight">
        {skill.name}
      </div>
    </div>
  )
}
