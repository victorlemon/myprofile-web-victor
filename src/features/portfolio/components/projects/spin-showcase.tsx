"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, BookOpen, Play } from "lucide-react"

import { cn } from "@/lib/utils"

const frames = [
  {
    file: "cover",
    label: "封面",
    alt: "阳光照进球馆，长耳袋鼠肥嘟嘟正手攻球，奶蛙准备接招",
  },
  {
    file: "match",
    label: "肥嘟嘟视角",
    alt: "单人练习实机画面，站在肥嘟嘟身后，隔网面对奶蛙",
  },
  {
    file: "guest2",
    label: "奶蛙视角",
    alt: "双人对战实机画面，奶蛙在近台等待肥嘟嘟发球",
  },
]

function SpinGallery() {
  const [current, setCurrent] = useState(0)

  return (
    <figure>
      <div
        className="relative isolate aspect-1859/846 overflow-hidden bg-[#111c30]"
        aria-live="polite"
      >
        {frames.map(({ file, alt }, i) => (
          <div
            key={file}
            aria-hidden={current !== i}
            className={cn(
              "absolute inset-0 motion-safe:transition-opacity motion-safe:duration-300",
              current !== i && "opacity-0"
            )}
          >
            {i !== 0 && (
              <div
                aria-hidden
                className="absolute inset-0 scale-110 bg-cover bg-center opacity-55 blur-lg"
                style={{
                  backgroundImage: "url(/games/spin/" + file + ".webp)",
                }}
              />
            )}
            <Image
              src={"/games/spin/" + file + ".webp"}
              alt={alt}
              fill
              loading={i === 0 ? "eager" : "lazy"}
              unoptimized
              className="object-contain"
            />
            {i === 0 && (
              <div className="absolute top-[5%] left-[3%] flex items-center gap-1 text-xl leading-none font-black tracking-tighter text-[#14203a] italic select-none sm:text-3xl">
                <svg
                  viewBox="0 0 54 43"
                  className="h-[0.85em] fill-[#ef4124]"
                  aria-hidden
                >
                  <path d="M16 22C17 10 29-1 41 2c13 3 14 16 5 25-5 5-11 7-17 7Z" />
                  <path d="M14 24l12 11-5 2-4-1-10 7-5-5 10-8ZM0 15h14l-2 4H0Zm6-8h14l-3.4 4H6Z" />
                  <circle cx="43" cy="38" r="4.5" />
                </svg>
                SPIN
              </div>
            )}
          </div>
        ))}
      </div>
      <figcaption className="flex items-center justify-between gap-2 border-b border-dashed border-line px-4 sm:px-6">
        <div
          role="group"
          aria-label="切换游戏画面"
          className="flex gap-4 sm:gap-6"
        >
          {frames.map(({ label }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={current === i}
              onClick={() => setCurrent(i)}
              className="relative min-h-11 cursor-pointer text-xs font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:text-foreground aria-pressed:after:absolute aria-pressed:after:inset-x-0 aria-pressed:after:bottom-0 aria-pressed:after:h-0.5 aria-pressed:after:bg-[#ef4124] sm:text-sm"
            >
              {label}
            </button>
          ))}
        </div>
        <span
          aria-hidden
          className="font-mono text-xs text-muted-foreground max-[22rem]:hidden"
        >
          0{current + 1} / 0{frames.length}
        </span>
      </figcaption>
    </figure>
  )
}

export function SpinShowcase({
  title,
  summary,
  href,
}: {
  title: string
  summary?: string
  href: string
}) {
  return (
    <article id="rally-spin" className="scroll-mt-(--header-height)">
      <SpinGallery />
      <div className="p-4 sm:p-6">
        <div className="flex items-center gap-3">
          <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
          <span className="font-mono text-xs text-muted-foreground">v2.2</span>
        </div>
        <p className="mt-2 max-w-prose text-sm/7 text-pretty text-muted-foreground sm:text-base/7">
          {summary}
        </p>
        <div className="mt-5 flex items-center gap-5">
          <a
            href={href}
            target="_blank"
            rel="noopener"
            className="group inline-flex h-11 items-center gap-2 rounded-lg bg-[#d63619] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#bd2c11]"
          >
            <Play className="size-4 fill-current" aria-hidden />
            开一局
            <ArrowUpRight
              className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              aria-hidden
            />
            <span className="sr-only">（新标签页打开游戏）</span>
          </a>
          <Link
            href="/blog/rally-spin-feel"
            className="inline-flex h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
          >
            <BookOpen className="size-4" aria-hidden />
            开发手记
          </Link>
        </div>
      </div>
    </article>
  )
}
