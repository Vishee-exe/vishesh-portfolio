import { useState } from 'react'
import StatBox from './StatBox.jsx'
import useScrollReveal from '../../hooks/useScrollReveal.js'

export default function GitHubStatsCard({
  username,
  profileUrl,
  chartUrl,
  tagline,
  proConfig,
  statsState,
}) {
  const [revealRef, isVisible] = useScrollReveal()
  const [chartFailed, setChartFailed] = useState(false)
  const { data, status, isStale, lastUpdated } = statsState

  const isError = status === 'error' || status === 'offline' || status === 'rate-limited'
  const fallbackVal = status === 'loading' ? '...' : isError ? 'ERR' : '--'
  const hasCompleteRepoMetrics = Boolean(data?.reposComplete)

  return (
    <div ref={revealRef} className={`reveal flex flex-col h-full ${isVisible ? 'active' : ''}`}>
      <div className="flex items-center gap-2 mb-4 border-b border-white/20 pb-2">
        <div className="w-8 h-8 bg-neo-green border-2 border-white flex items-center justify-center">
          <i className="ri-github-fill text-lg text-black" aria-hidden="true" />
        </div>
        <h3 className="text-2xl font-black uppercase text-white">GITHUB</h3>
      </div>

      <div className="border-4 border-white/20 p-6 bg-black flex-1 flex flex-col shadow-[8px_8px_0_rgba(0,0,0,1)] relative group">
        {/* Profile Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            {data?.avatarUrl ? (
              <img
                src={data.avatarUrl}
                alt={`${username} GitHub avatar`}
                className="w-9 h-9 border-2 border-neo-green object-cover"
              />
            ) : (
              <i className="ri-github-fill text-3xl text-neo-green" aria-hidden="true" />
            )}
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-xl font-black text-white leading-tight">{username}</h4>
                {proConfig?.enabled ? (
                  <span className="border border-neo-purple text-neo-purple px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider leading-none">
                    {proConfig.label || 'PRO'}
                  </span>
                ) : null}
              </div>
              <p className="text-[10px] font-mono text-neo-green uppercase tracking-widest">
                {tagline}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-neo-green tracking-tighter">
              {data ? data.publicGists : fallbackVal}
            </div>
            <p className="text-[8px] font-mono text-gray-500 uppercase">Public Gists</p>
          </div>
        </div>

        {/* 2x2 Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8 uppercase">
          <StatBox
            label="Public Repositories"
            value={data ? data.publicRepos : fallbackVal}
            accent="green"
          />
          <StatBox
            label={hasCompleteRepoMetrics ? 'Total Stars Earned' : 'Followers'}
            value={
              data
                ? hasCompleteRepoMetrics
                  ? data.totalStars
                  : data.followers
                : fallbackVal
            }
            accent="green"
          />
          <StatBox
            label={hasCompleteRepoMetrics ? 'Primary Languages' : 'Following'}
            value={
              data
                ? hasCompleteRepoMetrics
                  ? data.primaryLanguagesCount
                  : data.following
                : fallbackVal
            }
            accent="green"
          />
          <StatBox
            label="GitHub Since"
            value={data ? data.joinedLabel : status === 'loading' ? '...' : 'N/A'}
            accent="green"
            valueClassName="text-xl mt-1 leading-none"
          />
        </div>

        {/* GitHub Contribution Heatmap */}
        <div className="flex-1 flex flex-col justify-center mb-8">
          <div className="bg-black border-2 border-neo-green/30 p-2 overflow-hidden shadow-[4px_4px_0_rgba(51,255,87,0.1)] group hover:border-neo-green transition-colors duration-500 relative">
            <div
              aria-hidden="true"
              className="absolute top-1 right-1 w-1.5 h-1.5 bg-neo-green rounded-full animate-pulse"
            />
            <p className="text-[8px] font-mono text-neo-green/50 uppercase tracking-[0.2em] mb-1">
              Matrix_Output
            </p>
            {!chartFailed ? (
              <img
                src={chartUrl}
                alt={`${username} GitHub Contribution Graph`}
                onError={() => setChartFailed(true)}
                className="w-full h-auto filter brightness-110"
              />
            ) : (
              <div className="h-24 flex items-center justify-center font-mono text-xs text-neo-green/70 text-center px-2">
                CONTRIBUTION GRAPH SERVICE UNAVAILABLE
              </div>
            )}
          </div>
        </div>

        {isError && statsState.error ? (
          <p className="font-mono text-[10px] text-neo-red mb-2">{statsState.error}</p>
        ) : null}

        {isStale && lastUpdated ? (
          <p className="font-mono text-[10px] text-gray-500 mb-2">
            Cached snapshot ({new Date(lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})
          </p>
        ) : null}

        {/* Command Line Footer */}
        <div className="mt-auto flex items-center justify-between text-neo-green p-3 border-2 border-white/10 bg-neo-black font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span className="text-white/30">$</span>
            <span className="text-neo-green">gh --stats</span>
            <span className="animate-pulse">_</span>
          </div>
          <a
            href={data?.profileUrl || profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neo-green px-3 py-1 font-black uppercase border border-neo-green hover:bg-neo-green hover:text-black transition-all cursor-hover"
          >
            VIEW GITHUB →
          </a>
        </div>
      </div>
    </div>
  )
}
