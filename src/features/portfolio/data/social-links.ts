import type { SocialProfile } from "../types/social-links"

export type SocialName = "github" | "huggingface" | "xiaohongshu"
export const SOCIAL: Partial<Record<SocialName, SocialProfile>> = {
  github: {
    title: "GitHub",
    handle: "victorlemon",
    href: "https://github.com/victorlemon",
    sameAs: true,
  },
}
export type SocialLink = SocialProfile & { name: SocialName }
export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
