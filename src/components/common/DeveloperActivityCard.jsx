import StatBox from './StatBox.jsx'
import ActivityGraph from './ActivityGraph.jsx'
import useScrollReveal from '../../hooks/useScrollReveal.js'

export default function DeveloperActivityCard({
  username,
  activityUrl,
  activityState,
}) {
  const [revealRef, isVisible] = useScrollReveal()
  const { data, status, error, isStale, lastUpdated } = activityState

  const isError = status === 'error' || status === 'offline' || status === 'rate-limited'
  const fallbackVal = status === 'loading' ? '...' : isError ? 'ERR' : '--'

  return (
    <div ref={revealRef} className={`reveal flex flex-col h-full ${isVisible ? 'active' : ''}`}>
      <div className="flex items-center gap-2 mb-4 border-b border-white/20 pb-2">
        <div className="w-8 h-8 bg-neo-orange border-2 border-white flex items-center justify-center">
          <i className="ri-pulse-fill text-lg text-black" aria-hidden="true" />
        </div>
        <h3 className="text-2xl font-black uppercase text-white">DEVELOPER ACTIVITY</h3>
      </div>

      <div className="border-4 border-white/20 p-6 bg-black flex-1 flex flex-col shadow-[8px_8px_0_rgba(0,0,0,1)] relative group">
        {/* Profile Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <i className="ri-terminal-box-fill text-3xl text-neo-orange" aria-hidden="true" />
            <div>
              <h4 className="text-xl font-black text-white leading-tight">{username}</h4>
              <p className="text-[10px] font-mono text-neo-orange uppercase tracking-widest">
                Public Events Sample
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-neo-orange tracking-tighter">
              {data ? data.totalSampledEvents : fallbackVal}
            </div>
            <p className="text-[8px] font-mono text-gray-500 uppercase">Recent Events</p>
          </div>
        </div>

        {/* 2x2 Public Activity Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8 uppercase">
          <StatBox label="Public Pushes" value={data ? data.publicPushes : fallbackVal} accent="orange" />
          <StatBox label="Pull Requests" value={data ? data.pullRequests : fallbackVal} accent="orange" />
          <StatBox label="Active Repos" value={data ? data.activeReposCount : fallbackVal} accent="orange" />
          <StatBox
            label="Last Active"
            value={data ? data.lastActiveLabel : status === 'loading' ? '...' : 'N/A'}
            accent="orange"
            valueClassName="text-xl mt-1 leading-none"
          />
        </div>

        {/* Custom 30-Day Public Activity SVG Graph */}
        <div className="flex-1 flex flex-col justify-center mb-8">
          <div className="border-2 border-neo-orange/30 p-3 overflow-hidden bg-black shadow-[4px_4px_0_rgba(255,159,28,0.1)] group hover:border-neo-orange transition-colors duration-500 relative">
            <div
              aria-hidden="true"
              className="absolute top-1 right-1 w-1.5 h-1.5 bg-neo-orange rounded-full animate-pulse"
            />
            <ActivityGraph series={data?.dailySeries || []} status={status} error={error} />
          </div>
        </div>

        {isStale && lastUpdated ? (
          <p className="font-mono text-[10px] text-gray-500 mb-2">
            Cached snapshot ({new Date(lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})
          </p>
        ) : null}

        {/* Command Line Footer */}
        <div className="mt-auto flex items-center justify-between text-neo-orange p-3 border-2 border-white/10 bg-neo-black font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span className="text-white/30">$</span>
            <span className="text-neo-orange">gh --activity</span>
            <span className="animate-pulse">_</span>
          </div>
          <a
            href={activityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neo-orange px-3 py-1 font-black uppercase border border-neo-orange hover:bg-neo-orange hover:text-black transition-all cursor-hover"
          >
            VIEW ACTIVITY →
          </a>
        </div>
      </div>
    </div>
  )
}
