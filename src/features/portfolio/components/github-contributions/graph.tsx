"use client"

import { useEffect, useRef } from "react"
import { formatNumber } from "@/utils/format"
import { format, parseISO } from "date-fns"
import { LoaderIcon } from "lucide-react"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { Activity } from "@/registry/components/contribution-graph"
import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount,
} from "@/registry/components/contribution-graph"
import { SOCIAL } from "@/features/portfolio/data/social-links"

export function GitHubContributionGraph({
  data,
  source,
}: {
  data: Activity[]
  source: "github" | "blog"
}) {
  const container = useRef<HTMLElement>(null)
  const isGitHub = source === "github"
  const title = isGitHub ? "GitHub 贡献" : "博客更新"
  useEffect(() => {
    const calendar = container.current?.querySelector(".overflow-x-auto")
    if (calendar) calendar.scrollLeft = calendar.scrollWidth
  }, [data])
  if (!data.length) return null

  return (
    <figure ref={container}>
      <ContributionGraph
        className="mx-auto gap-4 py-4"
        data={data}
        blockSize={12}
        blockMargin={2}
        blockRadius={0}
        aria-label={title}
      >
        <ContributionGraphCalendar
          className="px-4 **:data-[slot=month-labels]:text-muted-foreground"
          title={title}
          aria-hidden
        >
          {({ activity, dayIndex, weekIndex }) => (
            <Tooltip>
              <TooltipTrigger
                render={
                  <g>
                    <ContributionGraphBlock
                      activity={activity}
                      dayIndex={dayIndex}
                      weekIndex={weekIndex}
                    />
                  </g>
                }
              />
              <TooltipContent className="font-sans">
                <p>
                  {format(parseISO(activity.date), "yyyy-MM-dd")} ·{" "}
                  {activity.count} 次{isGitHub ? "贡献" : "博客更新"}
                </p>
              </TooltipContent>
            </Tooltip>
          )}
        </ContributionGraphCalendar>

        <ContributionGraphFooter className="px-4 text-sm">
          <ContributionGraphTotalCount>
            {({ totalCount }) => (
              <figcaption className="text-pretty tabular-nums">
                <span className="mr-2 tracking-wide text-muted-foreground/80">
                  Fig. 2.
                </span>
                {isGitHub ? (
                  <a
                    href={SOCIAL.github?.href}
                    className="link-underline"
                    target="_blank"
                    rel="noopener"
                  >
                    @{SOCIAL.github?.handle}
                  </a>
                ) : (
                  "GitHub 暂不可用，显示博客更新"
                )}
                {" · "}
                {formatNumber(totalCount)} 次{isGitHub ? "贡献" : "更新"}
                {" · "}
                {format(parseISO(data[0].date), "yyyy.MM.dd")} –{" "}
                {format(parseISO(data[data.length - 1].date), "yyyy.MM.dd")}
              </figcaption>
            )}
          </ContributionGraphTotalCount>

          <ContributionGraphLegend aria-hidden />
        </ContributionGraphFooter>
      </ContributionGraph>
    </figure>
  )
}

export function GitHubContributionFallback() {
  return (
    <div className="flex h-45 w-full items-center justify-center">
      <LoaderIcon className="animate-spin text-muted-foreground" />
    </div>
  )
}
