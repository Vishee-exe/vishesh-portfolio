const CACHE_VERSION = 1
export const CACHE_TTL_MS = 30 * 60 * 1000 // 30 minutes

export function readCache(key, expectedUsername) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null
    const raw = window.localStorage.getItem(key)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    if (
      !parsed ||
      parsed.version !== CACHE_VERSION ||
      parsed.username !== expectedUsername ||
      typeof parsed.timestamp !== 'number' ||
      !parsed.data
    ) {
      window.localStorage.removeItem(key)
      return null
    }

    const age = Date.now() - parsed.timestamp
    return {
      data: parsed.data,
      timestamp: parsed.timestamp,
      isStale: age > CACHE_TTL_MS,
    }
  } catch {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // Ignore storage errors
    }
    return null
  }
}

export function writeCache(key, username, data) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    const payload = {
      version: CACHE_VERSION,
      username,
      timestamp: Date.now(),
      data,
    }
    window.localStorage.setItem(key, JSON.stringify(payload))
  } catch {
    // Gracefully ignore quota/private-mode localStorage failures
  }
}

export function formatShortDate(isoDate) {
  if (!isoDate) return 'N/A'
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return 'N/A'
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
}

export function formatRelativeOrShortDate(isoDate) {
  if (!isoDate) return 'N/A'
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return 'N/A'
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function processGitHubProfile(raw, repos = [], reposComplete = false) {
  const safeRepos = Array.isArray(repos) ? repos : []
  const nonForkRepos = safeRepos.filter((repo) => repo && !repo.fork)

  let totalStars = null
  let primaryLanguagesCount = null

  if (reposComplete) {
    totalStars = nonForkRepos.reduce(
      (sum, repo) => sum + (typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0),
      0,
    )
    primaryLanguagesCount = new Set(
      nonForkRepos.map((repo) => repo.language).filter(Boolean),
    ).size
  }

  return {
    username: raw.login,
    name: raw.name || raw.login,
    avatarUrl: raw.avatar_url || null,
    publicRepos: typeof raw.public_repos === 'number' ? raw.public_repos : 0,
    followers: typeof raw.followers === 'number' ? raw.followers : 0,
    following: typeof raw.following === 'number' ? raw.following : 0,
    publicGists: typeof raw.public_gists === 'number' ? raw.public_gists : 0,
    totalStars,
    primaryLanguagesCount,
    reposComplete,
    joinedLabel: formatShortDate(raw.created_at),
    profileUrl: raw.html_url || `https://github.com/${raw.login}`,
  }
}

export function buildThirtyDaySeries(events, now = new Date()) {
  const countsByDay = new Map()
  for (const event of events) {
    if (!event?.created_at) continue
    const dayKey = event.created_at.slice(0, 10)
    countsByDay.set(dayKey, (countsByDay.get(dayKey) || 0) + 1)
  }

  const series = []
  const baseUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  for (let i = 29; i >= 0; i -= 1) {
    const d = new Date(baseUtc - i * 86400000)
    const key = d.toISOString().slice(0, 10)
    series.push({
      date: key,
      label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }),
      count: countsByDay.get(key) || 0,
    })
  }
  return series
}

export function processDeveloperActivity(events = [], repos = []) {
  const safeEvents = Array.isArray(events) ? events : []
  const safeRepos = Array.isArray(repos) ? repos : []

  let publicPushes = 0
  let pullRequests = 0
  let issues = 0
  let repoCreations = 0
  const activeRepoSet = new Set()

  for (const event of safeEvents) {
    if (event?.repo?.name) activeRepoSet.add(event.repo.name)
    switch (event?.type) {
      case 'PushEvent':
        publicPushes += 1
        break
      case 'PullRequestEvent':
        pullRequests += 1
        break
      case 'IssuesEvent':
        issues += 1
        break
      case 'CreateEvent':
        if (event?.payload?.ref_type === 'repository') {
          repoCreations += 1
        }
        break
      default:
        break
    }
  }

  const latestEventDate = safeEvents[0]?.created_at || safeRepos[0]?.pushed_at || null
  const dailySeries = buildThirtyDaySeries(safeEvents)

  return {
    totalSampledEvents: safeEvents.length,
    publicPushes,
    pullRequests,
    issues,
    repoCreations,
    activeReposCount: activeRepoSet.size || safeRepos.length,
    lastActiveLabel: formatRelativeOrShortDate(latestEventDate),
    dailySeries,
    isEmpty: safeEvents.length === 0 && safeRepos.length === 0,
  }
}
