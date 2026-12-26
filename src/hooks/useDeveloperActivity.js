import { useEffect, useState } from 'react'
import { fetchGitHubPublicEvents, fetchGitHubPublicRepos } from '../services/githubService.js'
import { processDeveloperActivity, readCache, writeCache } from '../utils/githubStats.js'

const CACHE_KEY = 'vishesh_portfolio_gh_activity_v1'

export default function useDeveloperActivity(username) {
  const [state, setState] = useState({
    data: null,
    status: 'loading',
    error: null,
    isCached: false,
    isStale: false,
    lastUpdated: null,
  })

  useEffect(() => {
    if (!username) {
      setState({
        data: null,
        status: 'error',
        error: 'No GitHub username configured',
        isCached: false,
        isStale: false,
        lastUpdated: null,
      })
      return undefined
    }

    const cached = readCache(CACHE_KEY, username)
    if (cached && !cached.isStale) {
      setState({
        data: cached.data,
        status: cached.data.isEmpty ? 'empty' : 'success',
        error: null,
        isCached: true,
        isStale: false,
        lastUpdated: cached.timestamp,
      })
      return undefined
    }

    const controller = new AbortController()
    setState((prev) => ({
      ...prev,
      status: 'loading',
      error: null,
    }))

    Promise.all([
      fetchGitHubPublicEvents(username, { signal: controller.signal }),
      fetchGitHubPublicRepos(username, { signal: controller.signal }),
    ])
      .then(([events, repos]) => {
        const processed = processDeveloperActivity(events, repos)
        writeCache(CACHE_KEY, username, processed)
        setState({
          data: processed,
          status: processed.isEmpty ? 'empty' : 'success',
          error: null,
          isCached: false,
          isStale: false,
          lastUpdated: Date.now(),
        })
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        if (cached) {
          setState({
            data: cached.data,
            status: cached.data.isEmpty ? 'empty' : 'success',
            error: err.message,
            isCached: true,
            isStale: true,
            lastUpdated: cached.timestamp,
          })
          return
        }

        const mappedStatus =
          err.code === 'OFFLINE'
            ? 'offline'
            : err.code === 'RATE_LIMITED'
              ? 'rate-limited'
              : 'error'

        setState({
          data: null,
          status: mappedStatus,
          error: err.message,
          isCached: false,
          isStale: false,
          lastUpdated: null,
        })
      })

    return () => controller.abort()
  }, [username])

  return state
}
