import { codingStats, githubAchievements } from '../../data/portfolio.js'
import useGitHubStats from '../../hooks/useGitHubStats.js'
import useDeveloperActivity from '../../hooks/useDeveloperActivity.js'
import GitHubStatsCard from '../common/GitHubStatsCard.jsx'
import DeveloperActivityCard from '../common/DeveloperActivityCard.jsx'
import GitHubAchievements from '../common/GitHubAchievements.jsx'

export default function CodingStats() {
  const githubState = useGitHubStats(codingStats.githubUsername)
  const activityState = useDeveloperActivity(codingStats.githubUsername)

  const isLive =
    githubState.status === 'success' ||
    activityState.status === 'success' ||
    activityState.status === 'empty'
  const isOffline = githubState.status === 'offline' && activityState.status === 'offline'
  const isLoading = githubState.status === 'loading' || activityState.status === 'loading'
  const statusText = isOffline
    ? 'OFFLINE'
    : isLive
      ? 'LIVE'
      : isLoading
        ? 'SYNCING'
        : 'UNAVAILABLE'

  return (
    <section
      id="coding-stats"
      className="py-12 bg-neo-black text-white border-y-4 border-black relative overflow-hidden scroll-mt-20"
    >
      <div aria-hidden="true" className="bg-neo-dark-grid absolute inset-0 opacity-20" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Compact Header */}
        <div className="flex justify-between items-center mb-6 border-b-2 border-white pb-3">
          <h2 className="text-4xl md:text-5xl font-black uppercase text-white tracking-tight">
            CODING<span className="text-neo-green">_STATS</span>
          </h2>
          <div className="flex items-center gap-2">
            <div
              aria-hidden="true"
              className={`w-2 h-2 rounded-full ${
                isOffline || (!isLive && !isLoading) ? 'bg-red-500' : 'bg-green-500 animate-pulse'
              }`}
            />
            <p className="font-mono text-neo-green text-xs font-bold">{statusText}</p>
          </div>
        </div>

        {/* Two Column Layout: GitHub | Developer Activity (extensible for future LeetCode) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:auto-rows-fr">
          <GitHubStatsCard
            username={codingStats.githubUsername}
            profileUrl={codingStats.githubProfileUrl}
            chartUrl={codingStats.contributionChartUrl}
            tagline="Open Source & Full Stack"
            proConfig={codingStats.githubPro}
            statsState={githubState}
          />

          {codingStats.secondaryProvider === 'developerActivity' ? (
            <DeveloperActivityCard
              username={codingStats.githubUsername}
              activityUrl={codingStats.githubActivityUrl}
              activityState={activityState}
            />
          ) : null}
        </div>

        {/* Confirmed GitHub Achievements Panel */}
        <GitHubAchievements achievements={githubAchievements} />
      </div>
    </section>
  )
}
