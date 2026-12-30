import Link from "next/link"

import { LICENSE, UPSTREAM_REPO_URL } from "@/config/site"
import { USER } from "@/features/portfolio/data/user"

import { SiteFooterInteractiveLogotype } from "./site-footer-brand"
import { VictorMark } from "./victor-brand"

export function SiteFooterCad() {
  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto border-x border-t px-4 py-5 md:max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 font-medium"
            aria-label="首页"
          >
            <VictorMark className="size-5" />
            {USER.displayName}
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <Link href="/now">近况</Link>
            <Link href="/blog">博客</Link>
            <Link href="/bookmarks">书签</Link>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          基于{" "}
          <a
            href={UPSTREAM_REPO_URL}
            className="link-underline"
            target="_blank"
            rel="noopener"
          >
            开源作品集
          </a>{" "}
          ·{" "}
          <a
            href={LICENSE.url}
            className="link-underline"
            target="_blank"
            rel="noopener"
          >
            {LICENSE.name}
          </a>
        </p>
      </div>
      <SiteFooterInteractiveLogotype />
      <div className="h-(--fade-bottom-height)" />
      <div className="pb-[env(safe-area-inset-bottom,0)]" />
    </footer>
  )
}
