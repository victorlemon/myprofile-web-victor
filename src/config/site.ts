import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

export { MAIN_NAV, MOBILE_NAV } from "./navigation"

/**
 * The published origin, without protocol. Single place to change when the
 * deployment target is settled; `.env.local` overrides the dev origin through
 * `NEXT_PUBLIC_APP_URL`, and production should set that variable too.
 *
 * Change this when a custom domain is attached — the Vercel project URL is
 * only the default.
 */
export const SITE_DOMAIN = new URL(
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
).hostname

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

export const LICENSE = {
  name: "MIT 许可证",
  url: "https://github.com/victorlemon/myprofile-web-victor/blob/main/LICENSE",
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

/**
 * No X account yet. The `twitter.site` / `twitter.creator` metadata fields are
 * optional, so pages can keep passing this through and Next simply omits them.
 * Once `SOCIAL.x` is back on, point this at `SOCIAL.x.handle`.
 */
export const X_HANDLE: string | undefined = undefined

export const GITHUB_USERNAME = SOCIAL.github?.handle
export const SOURCE_CODE_GITHUB_REPO = "victorlemon/myprofile-web-victor"
export const SOURCE_CODE_GITHUB_URL =
  "https://github.com/victorlemon/myprofile-web-victor"

/**
 * Upstream project this site was forked from. Used for the attribution in the
 * footer; the license and trademark notices stay with the original authors.
 */
export const UPSTREAM_REPO_URL = "https://github.com/AnxForever/anx-portfolio"

export const SPONSORSHIP_URL = process.env.NEXT_PUBLIC_SPONSORSHIP_URL || ""

export const UTM_PARAMS = {
  utm_source: SITE_DOMAIN,
}
