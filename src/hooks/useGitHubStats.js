import { useEffect, useState } from 'react'
import { fetchAllGitHubPublicRepos, fetchGitHubProfile } from '../services/githubService.js'
import { processGitHubProfile, readCache, writeCache } from '../utils/githubStats.js'

const CACHE_KEY = 'vishesh_portfolio_gh_profile_v2'

export default function useGitHubStats(username) {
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
        status: 'success',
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
      fetchGitHubProfile(username, { signal: controller.signal }),
      fetchAllGitHubPublicRepos(username, { signal: controller.signal }).catch(() => ({
        repos: [],
        complete: false,
      })),
    ])
      .then(([rawProfile, repoResult]) => {
        const processed = processGitHubProfile(rawProfile, repoResult.repos, repoResult.complete)
        writeCache(CACHE_KEY, username, processed)
        setState({
          data: processed,
          status: 'success',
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
            status: 'success',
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
