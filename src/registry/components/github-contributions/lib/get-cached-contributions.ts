import { unstable_cache } from "next/cache"

import type { Activity } from "@/registry/components/contribution-graph"

type GitHubContributionsResponse = {
  contributions: Activity[]
}

export const getCachedContributions = unstable_cache(
  async (username: string) => {
    const apiUrl = process.env.NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL
    // No contributions API configured — callers treat an empty list as
    // "nothing to show" rather than an error worth failing the page over.
    if (!apiUrl) {
      return []
    }

    const res = await fetch(`${apiUrl}/${username}?y=last`, {
      signal: AbortSignal.timeout(4500),
    })
    if (!res.ok) {
      throw new Error("GitHub contributions unavailable")
    }
    const data = (await res.json()) as GitHubContributionsResponse
    if (
      !Array.isArray(data.contributions) ||
      !data.contributions.every(
        ({ date, count, level }) =>
          /^\d{4}-\d{2}-\d{2}$/.test(date) &&
          Number.isFinite(Date.parse(date)) &&
          Number.isSafeInteger(count) &&
          count >= 0 &&
          Number.isInteger(level) &&
          level >= 0 &&
          level <= 4
      )
    )
      throw new Error("Invalid GitHub contributions")
    return data.contributions.sort((a, b) => a.date.localeCompare(b.date))
  },
  ["github-contributions"],
  { revalidate: 86400 } // Cache for 1 day (86400 seconds)
)
