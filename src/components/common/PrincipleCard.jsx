/**
 * Reusable terminal-style card for Engineering Principles marquee.
 */
export default function PrincipleCard({ item, isDuplicate = false }) {
  return (
    <article
      tabIndex={isDuplicate ? -1 : 0}
      className={`flex-shrink-0 w-[85vw] sm:w-[450px] bg-neo-black border-4 border-white/10 p-8 shadow-hard ${item.accentBorderHover} hover:-translate-y-2 focus:-translate-y-2 transition-all duration-500 relative group/card overflow-hidden text-left whitespace-normal focus:outline-none`}
    >
      <div aria-hidden="true" className={`absolute top-0 left-0 w-full h-1 ${item.accentBg}`} />
      <div aria-hidden="true" className="absolute -top-4 -right-4 w-12 h-12 bg-white/5 rotate-45" />

      <div className="flex justify-between items-start mb-6">
        <div className={`font-mono ${item.accentText} text-xs font-bold tracking-widest uppercase`}>
          {item.code}
        </div>
        <div className="text-[10px] font-mono text-gray-400">DEV_NOTE</div>
      </div>

      <div className="font-mono text-gray-400 text-[10px] mb-2 uppercase tracking-tight">
        {item.title}
      </div>

      <p className="font-bold text-xl leading-snug mb-6 text-white/90">
        &ldquo;{item.quote}&rdquo;
      </p>

      <div className={`flex items-center gap-2 font-mono text-xs ${item.accentText} uppercase`}>
        <i className="ri-terminal-line text-base" aria-hidden="true" />
        <span>ENGINEERING_PRINCIPLE</span>
      </div>
    </article>
  )
}
