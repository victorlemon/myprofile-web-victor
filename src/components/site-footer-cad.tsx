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
          <Link href="/" className="flex items-center gap-2 font-medium" aria-label="Home">
            <VictorMark className="size-5" />
            {USER.displayName}
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <Link href="/now">Now</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/bookmarks">Bookmarks</Link>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Based on an <a href={UPSTREAM_REPO_URL} className="link-underline" target="_blank" rel="noopener">open-source portfolio</a> · <a href={LICENSE.url} className="link-underline" target="_blank" rel="noopener">{LICENSE.name}</a>
        </p>
      </div>
      <SiteFooterInteractiveLogotype />
      <div className="h-(--fade-bottom-height)" />
      <div className="pb-[env(safe-area-inset-bottom,0)]" />
    </footer>
  )
}
