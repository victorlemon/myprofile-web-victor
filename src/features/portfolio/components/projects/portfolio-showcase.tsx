"use client"

import { useEffect, useState } from "react"
import {
  ArrowUpRight,
  BatteryFull,
  Code2,
  Signal,
  Wifi,
} from "lucide-react"

import { SITE_INFO, SOURCE_CODE_GITHUB_URL } from "@/config/site"
import { Tag } from "@/components/ui/tag"

// The site mock is parked for now; flip to get the 游戏/网站 toggle back.
const SHOW_SITE_PREVIEW = false

type PhoneView = "game" | "site"

// Landscape phone chrome, as a share of the screen height. The game sits in
// the safe area between the status bar and the home indicator.
const STATUS_BAR = "7cqh"
const HOME_AREA = "6cqh"
const GAME_HEIGHT = `calc(100cqh - ${STATUS_BAR} - ${HOME_AREA})`

function usePhoneClock() {
  // Rendered on the server too, so start neutral to avoid a hydration mismatch.
  const [clock, setClock] = useState("--:--")

  useEffect(() => {
    const update = () =>
      setClock(
        new Date()
          .toLocaleTimeString("zh-CN", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })
          .replace(/^24/, "00")
      )
    update()
    const id = setInterval(update, 10_000)
    return () => clearInterval(id)
  }, [])

  return clock
}

export function PortfolioShowcase({
  title,
  summary,
  skills,
}: {
  title: string
  summary?: string
  skills: string[]
}) {
  const [view, setView] = useState<PhoneView>("game")
  const clock = usePhoneClock()
  const showSite = SHOW_SITE_PREVIEW && view === "site"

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

          <div className="phone-float relative h-46 w-96 rounded-[2.4rem] bg-linear-to-br from-zinc-400 via-zinc-800 to-zinc-600 p-[0.2rem] shadow-[0_44px_80px_-34px_rgba(15,23,42,0.6),0_24px_48px_-26px_rgba(15,23,42,0.45)] sm:h-52 sm:w-108">
            {/* container-type:size exposes the screen size; the game is sized
                from its height so the 16:9 frame stays exact. */}
            <div className="relative size-full overflow-hidden rounded-[2.2rem] bg-[#0c0f16] ring-1 ring-black/60 [container-type:size]">
              {showSite ? (
                <iframe
                  key="site"
                  src="/phone-preview.html"
                  title="手机端页面预览"
                  className="absolute top-1/2 left-1/2 border-0"
                  style={{
                    width: "100cqh",
                    height: "min(100cqw, calc(100cqh * 844 / 390))",
                    transform: "translate(-50%, -50%) rotate(90deg)",
                  }}
                  loading="lazy"
                />
              ) : (
                <iframe
                  key="game"
                  src="/games/spin-sunset-rally.html"
                  title="手机中运行的 SPIN 落日对决"
                  className="absolute left-1/2 -translate-x-1/2 border-0"
                  style={{
                    top: STATUS_BAR,
                    width: `calc(${GAME_HEIGHT} * 16 / 9)`,
                    height: GAME_HEIGHT,
                  }}
                  loading="lazy"
                />
              )}

              {/* Landscape phone chrome: status bar, side camera cutout and
                  home indicator. Decorative, and never blocks the game. */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between text-white/85"
                style={{ height: STATUS_BAR, paddingInline: "5cqh" }}
              >
                <span
                  className="font-mono leading-none font-semibold tabular-nums"
                  style={{ fontSize: "4cqh" }}
                >
                  {clock}
                </span>
                <span
                  className="flex items-center [&_svg]:fill-current"
                  style={{ gap: "1.8cqh" }}
                >
                  <Signal aria-hidden style={{ width: "3.6cqh", height: "3.6cqh" }} />
                  <Wifi aria-hidden style={{ width: "3.6cqh", height: "3.6cqh" }} />
                  <BatteryFull aria-hidden style={{ width: "4.6cqh", height: "3.6cqh" }} />
                </span>
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-0 z-30 -translate-y-1/2 rounded-r-full bg-black"
                style={{ height: "38cqh", width: "3cqw" }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-center justify-center"
                style={{ height: HOME_AREA }}
              >
                <span
                  className="rounded-full bg-white/70"
                  style={{ height: "1cqh", width: "26cqh" }}
                />
              </div>
              <div className="phone-glare pointer-events-none absolute inset-0 z-20 rounded-[2.2rem]" />
            </div>
          </div>
        </div>

        <figcaption className="relative flex items-center justify-between gap-3 border-t border-dashed border-line px-4 py-2.5 font-mono text-[11px] tracking-wide text-muted-foreground sm:px-6">
          <span>Fig. 2 — Mobile</span>
          {SHOW_SITE_PREVIEW && (
            <div
              role="group"
              aria-label="切换手机演示内容"
              className="flex items-center gap-0.5 rounded-full border border-line p-0.5"
            >
              <button
                type="button"
                aria-pressed={view === "game"}
                onClick={() => setView("game")}
                className="h-7 cursor-pointer rounded-full px-3 transition-colors hover:text-foreground aria-pressed:bg-foreground aria-pressed:text-background aria-pressed:hover:text-background"
              >
                游戏
              </button>
              <button
                type="button"
                aria-pressed={view === "site"}
                onClick={() => setView("site")}
                className="h-7 cursor-pointer rounded-full px-3 transition-colors hover:text-foreground aria-pressed:bg-foreground aria-pressed:text-background aria-pressed:hover:text-background"
              >
                网站
              </button>
            </div>
          )}
          <span aria-hidden>844 × 390</span>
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
