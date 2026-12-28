import { ArrowUpRight, Code2 } from "lucide-react"

import { SITE_INFO, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import { Tag } from "@/components/ui/tag"

export function PortfolioShowcase({
  title,
  summary,
  skills,
}: {
  title: string
  summary?: string
  skills: string[]
}) {
  return (
    <article id="victor-portfolio" className="scroll-mt-(--header-height)">
      <figure
        className="relative isolate overflow-hidden border-b border-dashed border-line"
        style={{
          background:
            "radial-gradient(ellipse at 50% 38%, color-mix(in oklab, var(--foreground) 6%, transparent), transparent 66%)",
        }}
      >
        <div className="relative mx-auto w-fit px-4 py-8 sm:py-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_center,black_20%,transparent_72%)] bg-size-[32px_32px] opacity-40"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-72 -translate-1/2 rounded-full bg-blue-500/15 blur-3xl"
          />

          <div className="phone-float relative h-96 w-46 rounded-[2.4rem] bg-linear-to-br from-zinc-400 via-zinc-800 to-zinc-600 p-[0.2rem] shadow-[0_44px_80px_-34px_rgba(15,23,42,0.6),0_24px_48px_-26px_rgba(15,23,42,0.45)] sm:h-108 sm:w-52">
            <div className="relative size-full overflow-hidden rounded-[2.2rem] bg-[#0c0f16] ring-1 ring-black/60">
              <iframe
                src="/phone-preview.html"
                title="手机端页面预览"
                className="size-full border-0"
                loading="lazy"
              />
              <div className="phone-glare pointer-events-none absolute inset-0 z-20 rounded-[2.2rem]" />
            </div>
          </div>
        </div>

        <figcaption className="relative flex items-center justify-between gap-3 border-t border-dashed border-line px-4 py-2.5 font-mono text-[11px] tracking-wide text-muted-foreground sm:px-6">
          <span>Fig. 2 — Mobile</span>
          <span aria-hidden>390 × 844</span>
        </figcaption>
      </figure>

      <div className="p-4 sm:p-6">
        <div className="flex items-center gap-3">
          <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
          <span className="font-mono text-xs text-muted-foreground">
            移动端
          </span>
        </div>
        {summary && (
          <p className="mt-2 max-w-prose text-sm/7 text-pretty text-muted-foreground sm:text-base/7">
            {summary}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {skills.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <a
            href={SITE_INFO.url}
            target="_blank"
            rel="noopener"
            className="group inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-4 text-sm font-semibold text-background transition-opacity hover:opacity-85"
          >
            打开网站
            <ArrowUpRight
              className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
          <a
            href={SOURCE_CODE_GITHUB_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
          >
            <Code2 className="size-4" aria-hidden />
            查看源码
          </a>
        </div>
      </div>
    </article>
  )
}
