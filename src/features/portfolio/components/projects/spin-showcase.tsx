import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, BookOpen, Play } from "lucide-react"

function SpinGallery() {
  return (
    <figure>
      <div className="relative isolate aspect-1366/768 overflow-hidden bg-[#111c30]">
        <Image
          src="/games/spin/match.webp"
          alt="单人练习实机画面，站在肥嘟嘟身后，隔网面对奶蛙"
          fill
          loading="lazy"
          decoding="async"
          unoptimized
          className="object-contain"
        />
      </div>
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
