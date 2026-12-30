import "server-only"

import { formatISO, parseISO, subDays } from "date-fns"

import { GITHUB_USERNAME } from "@/config/site"
import type { Activity } from "@/registry/components/contribution-graph"
import {
  getCachedContributions,
  getCachedContributionsFromHtml,
} from "@/registry/components/github-contributions/lib/get-cached-contributions"
import { getBlogPosts } from "@/features/doc/data/documents"

import { USER } from "./user"

function getSiteActivity(): Activity[] {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: USER.timeZone,
  }).format(new Date())
  const firstDay = formatISO(subDays(parseISO(today), 364), {
    representation: "date",
  })
  const counts = new Map<string, number>([
    [firstDay, 0],
    [today, 0],
  ])
  for (const { metadata } of getBlogPosts()) {
    for (const date of new Set([metadata.createdAt, metadata.updatedAt])) {
      if (date >= firstDay && date <= today)
        counts.set(date, (counts.get(date) ?? 0) + 1)
    }
  }
  return Array.from(counts, ([date, count]) => ({
    date,
    count,
    level: Math.min(count * 2, 4),
  })).sort((a, b) => a.date.localeCompare(b.date))
}

export async function getGitHubContributions() {
  if (GITHUB_USERNAME) {
    const contributions = await getCachedContributions(GITHUB_USERNAME).catch(
      () => []
    )
    if (contributions.length)
      return { source: "github" as const, contributions }

    const htmlContributions = await getCachedContributionsFromHtml(
      GITHUB_USERNAME
    ).catch(() => [])
    if (htmlContributions.length)
      return { source: "github" as const, contributions: htmlContributions }
  }
  return { source: "blog" as const, contributions: getSiteActivity() }
}
