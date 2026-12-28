import { describe, expect, it } from "vitest"

import nextConfig from "../../next.config"

describe("legacy redirects", () => {
  it("retains only Victor’s site redirects", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? []
    expect(redirects.some(({ source }) => source.startsWith("/scripts/"))).toBe(false)
    expect(redirects).toContainEqual({
      source: "/projects",
      destination: "/#projects",
      permanent: true,
    })
    expect(redirects.some(({ source }) => source === "/status")).toBe(false)
  })
})
