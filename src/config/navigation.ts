import type { Route } from "next"

import type { NavItem } from "@/types/nav"
import { TEMPLATES_ENABLED } from "@/config/features"

type SiteNavItem = NavItem<Route> & {
  shortcut: string
}

const PAGES: SiteNavItem[] = [
  { title: "博客", href: "/blog", shortcut: "GL" },
  { title: "近况", href: "/now", shortcut: "GN" },
  { title: "书签", href: "/bookmarks", shortcut: "GM" },
]

// Template previews stay repo-only unless explicitly enabled (see features.ts).
const TEMPLATE_NAV: SiteNavItem = {
  title: "模板",
  href: "/templates",
  shortcut: "GT",
}

// Navigation, search and keyboard shortcuts share the same published pages.
export const MAIN_NAV: SiteNavItem[] = TEMPLATES_ENABLED
  ? [...PAGES, TEMPLATE_NAV]
  : PAGES

export const MOBILE_NAV: SiteNavItem[] = [
  { title: "首页", href: "/", shortcut: "GH" },
  ...MAIN_NAV,
]
