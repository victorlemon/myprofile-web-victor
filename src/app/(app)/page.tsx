import { Suspense } from "react"
import type { Metadata } from "next"
import type { ProfilePage, WithContext } from "schema-dts"

import { CARBON_ADS } from "@/config/ads"
import { JSON_LD_ID } from "@/config/json-ld"
import { JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl, cn } from "@/lib/utils"
import { FloatingCarbonAds } from "@/components/floating-carbon-ads"
import { getBlogPosts } from "@/features/doc/data/documents"
import { Blog } from "@/features/portfolio/components/blog"
import { Education } from "@/features/portfolio/components/education"
import { Experiences } from "@/features/portfolio/components/experiences"
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"
import { GitHubContributionFallback } from "@/features/portfolio/components/github-contributions/graph"
import { Hello } from "@/features/portfolio/components/hello"
import { Insights } from "@/features/portfolio/components/insights"
import { Overview } from "@/features/portfolio/components/overview"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { Projects } from "@/features/portfolio/components/projects"
import { Recognition } from "@/features/portfolio/components/recognition"
import { SocialLinks } from "@/features/portfolio/components/social-links"
import { Sponsors } from "@/features/portfolio/components/sponsors"
import { SponsorsCarousel } from "@/features/portfolio/components/sponsors-carousel"
import { TechStack } from "@/features/portfolio/components/tech-stack"
import { Testimonials } from "@/features/portfolio/components/testimonials"
import { EDUCATION } from "@/features/portfolio/data/education"
import { EXPERIENCES } from "@/features/portfolio/data/experiences"
import { PROJECTS } from "@/features/portfolio/data/projects"
import { RECOGNITION } from "@/features/portfolio/data/recognition"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { TECH_STACK } from "@/features/portfolio/data/tech-stack"
import { USER } from "@/features/portfolio/data/user"

export const revalidate = 3600

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

export default function HomePage() {
  return (
    <>
      <JsonLdScript data={getProfilePageJsonLd()} />
      {CARBON_ADS && <FloatingCarbonAds />}

      <div className="[--separator-height:--spacing(8)] **:data-[slot=panel]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]">
        <div className="mx-auto md:max-w-3xl">
          <ProfileHeader />
          <Separator />

          {SOCIAL_LINKS.length > 0 && <SocialLinks />}
          <Overview />
          <Suspense fallback={<GitHubContributionFallback />}>
            <GitHubContributions />
          </Suspense>
          <Separator />
          <Hello />
          <SponsorsCarousel />
          <Testimonials />
          {PROJECTS.length > 0 && (
            <>
              <Separator />
              <Projects />
            </>
          )}
          {getBlogPosts().length > 0 && (
            <>
              <Separator />
              <Blog />
            </>
          )}
          {TECH_STACK.length > 0 && (
            <>
              <Separator />
              <TechStack />
            </>
          )}
          {EXPERIENCES.length > 0 && (
            <>
              <Separator />
              <Experiences />
            </>
          )}
          {EDUCATION.length > 0 && (
            <>
              <Separator />
              <Education />
            </>
          )}
          {RECOGNITION.length > 0 && (
            <>
              <Separator />
              <Recognition />
            </>
          )}
          {process.env.OPENPANEL_PROJECT_ID && (
            <Suspense fallback={null}>
              <Insights />
            </Suspense>
          )}
          <Sponsors />
        </div>
      </div>
    </>
  )
}

function getProfilePageJsonLd(): WithContext<ProfilePage> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl("/"),
    ...(USER.dateCreated && {
      dateCreated: new Date(USER.dateCreated).toISOString(),
    }),
    dateModified: new Date().toISOString(),
    // Reference the Person defined in the WebSite node (rendered globally in
    // the root layout) so both blocks resolve to the same entity.
    mainEntity: { "@id": JSON_LD_ID.person },
  }
}

function Separator({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "stripe-divider h-(--separator-height) w-full border-x",
        className
      )}
    >
      {/* <div
        className="absolute -top-1.25 -left-1.25 z-2 flex size-2.25 border bg-background"
        aria-hidden
      />
      <div
        className="absolute -top-1.25 -right-1.25 z-2 flex size-2.25 border bg-background"
        aria-hidden
      /> */}
    </div>
  )
}
