import { unstable_cache } from "next/cache"

import type { Activity } from "@/registry/components/contribution-graph"

type GitHubContributionsResponse = {
  contributions: Activity[]
}

function parseContributionsHtml(html: string): Activity[] {
  const dayCounts = new Map<string, number>()

  for (const match of html.matchAll(
    /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g
  )) {
    const text = match[2].replace(/<[^>]+>/g, "")
    const count = text.match(/([\d,]+)\s+contributions?/i)
    dayCounts.set(match[1], count ? Number(count[1].replace(/,/g, "")) : 0)
  }

  const days: Activity[] = []

  for (const match of html.matchAll(
    /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g
  )) {
    const tag = match[0]
    const level = tag.match(/data-level="([0-4])"/)?.[1]
    const id = tag.match(/id="([^"]+)"/)?.[1]

    if (!id || !level) continue

    days.push({
      date: match[1],
      count: dayCounts.get(id) ?? 0,
      level: Number(level) as Activity["level"],
    })
  }

  return days.sort((a, b) => a.date.localeCompare(b.date)).slice(-365)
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

/**
 * Some deployments cannot reach the public contributions API. GitHub's own
 * profile calendar still exposes the same daily levels and counts, so keep the
 * graph accurate instead of falling back to the sparse blog activity.
 */
export const getCachedContributionsFromHtml = unstable_cache(
  async (username: string) => {
    const res = await fetch(
      `https://github.com/users/${encodeURIComponent(username)}/contributions`,
      {
        headers: {
          "User-Agent": "victor-portfolio-contributions",
          "Accept-Language": "en-US,en;q=0.9",
        },
        signal: AbortSignal.timeout(4500),
      }
    )
    if (!res.ok) {
      throw new Error("GitHub contributions calendar unavailable")
    }

    const contributions = parseContributionsHtml(await res.text())
    if (!contributions.length) {
      throw new Error("No GitHub contributions found")
    }
    return contributions
  },
  ["github-contributions-html"],
  { revalidate: 86400 }
)
