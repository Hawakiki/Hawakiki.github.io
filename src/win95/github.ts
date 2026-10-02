import { useEffect, useState } from 'react'

export type RepoStats = { stars: number; pushedAt: string }

type ApiRepo = { name: string; stargazers_count: number; pushed_at: string }

// One request for every repo, shared across remounts (e.g. a restart).
let request: Promise<Record<string, RepoStats>> | null = null

function loadStats() {
  request ??= fetch('https://api.github.com/users/Hawakiki/repos?per_page=100')
    .then((res) => {
      if (!res.ok) throw new Error(`GitHub API responded ${res.status}`)
      return res.json() as Promise<ApiRepo[]>
    })
    .then((repos) =>
      Object.fromEntries(
        repos.map((r) => [r.name, { stars: r.stargazers_count, pushedAt: r.pushed_at }]),
      ),
    )
  return request
}

/** Live stars and last push per repo name; null until loaded or if GitHub is unreachable. */
export function useRepoStats() {
  const [stats, setStats] = useState<Record<string, RepoStats> | null>(null)
  useEffect(() => {
    let live = true
    loadStats().then(
      (s) => {
        if (live) setStats(s)
      },
      () => {
        request = null
      },
    )
    return () => {
      live = false
    }
  }, [])
  return stats
}
