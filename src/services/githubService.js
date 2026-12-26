const GITHUB_API_BASE = 'https://api.github.com'
const DEFAULT_TIMEOUT_MS = 10000

export class GitHubApiError extends Error {
  constructor(message, { code = 'API_ERROR', status = 0 } = {}) {
    super(message)
    this.name = 'GitHubApiError'
    this.code = code
    this.status = status
  }
}

async function fetchGitHubJson(path, { signal, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new GitHubApiError('Browser is offline', { code: 'OFFLINE' })
  }

  const timeoutController = new AbortController()
  const timeoutId = setTimeout(() => timeoutController.abort(), timeoutMs)

  const onExternalAbort = () => timeoutController.abort()
  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeoutId)
      throw new DOMException('Aborted', 'AbortError')
    }
    signal.addEventListener('abort', onExternalAbort, { once: true })
  }

  try {
    const response = await fetch(`${GITHUB_API_BASE}${path}`, {
      signal: timeoutController.signal,
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    })

    if (!response.ok) {
      const rateRemaining = response.headers.get('x-ratelimit-remaining')
      if (response.status === 403 && (rateRemaining === '0' || rateRemaining === null)) {
        throw new GitHubApiError('GitHub API rate limit exceeded', {
          code: 'RATE_LIMITED',
          status: 403,
        })
      }
      if (response.status === 404) {
        throw new GitHubApiError('GitHub user not found', {
          code: 'NOT_FOUND',
          status: 404,
        })
      }
      throw new GitHubApiError(`GitHub API error (${response.status})`, {
        code: 'HTTP_ERROR',
        status: response.status,
      })
    }

    return await response.json()
  } catch (err) {
    if (err.name === 'AbortError') {
      if (signal?.aborted) throw err
      throw new GitHubApiError('GitHub API request timed out', { code: 'TIMEOUT' })
    }
    if (err instanceof GitHubApiError) throw err
    throw new GitHubApiError('Network error while contacting GitHub', { code: 'NETWORK_ERROR' })
  } finally {
    clearTimeout(timeoutId)
    if (signal) {
      signal.removeEventListener('abort', onExternalAbort)
    }
  }
}

export function fetchGitHubProfile(username, options) {
  return fetchGitHubJson(`/users/${encodeURIComponent(username)}`, options)
}

export function fetchGitHubPublicEvents(username, options) {
  return fetchGitHubJson(`/users/${encodeURIComponent(username)}/events/public?per_page=100`, options)
}

export function fetchGitHubPublicRepos(username, options) {
  return fetchGitHubJson(
    `/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=30`,
    options,
  )
}

export async function fetchAllGitHubPublicRepos(username, options = {}) {
  const perPage = 100
  const maxPages = 10
  const allRepos = []

  for (let page = 1; page <= maxPages; page += 1) {
    const batch = await fetchGitHubJson(
      `/users/${encodeURIComponent(username)}/repos?type=owner&per_page=${perPage}&page=${page}`,
      options,
    )
    if (!Array.isArray(batch)) {
      return { repos: allRepos, complete: false }
    }
    allRepos.push(...batch)
    if (batch.length < perPage) {
      return { repos: allRepos, complete: true }
    }
  }

  return { repos: allRepos, complete: false }
}
