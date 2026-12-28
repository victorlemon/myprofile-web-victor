import { readFileSync } from "node:fs"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { clampParam } from "../params"

const geistMedium = readFileSync(
  join(process.cwd(), "src/assets/fonts/Geist-Medium.ttf")
)

const geistSemiBold = readFileSync(
  join(process.cwd(), "src/assets/fonts/Geist-SemiBold.ttf")
)

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const domain = clampParam(searchParams.get("domain"), 120)
  const isForSale = searchParams.get("sale") === "true"

  return new ImageResponse(
    <div tw="flex text-black bg-white w-full h-full p-16">
      <div tw="flex-1 flex flex-col justify-center border-l border-r border-zinc-200">
        <div tw="flex justify-center border-t border-b border-zinc-200">
          <h1
            tw="mt-8 mb-4 ml-8 mr-8"
            style={{
              fontFamily: "GeistSans",
              fontWeight: 600,
              fontSize: 88,
              letterSpacing: "-0.025em",
            }}
          >
            {domain}
          </h1>
        </div>

        <div tw="flex justify-center border-b border-zinc-200">
          <p
            tw="mt-0 mb-0 pt-4 pb-4 pl-8 pr-8"
            style={{
              fontFamily: "GeistSans",
              fontWeight: 500,
              fontSize: 32,
              color: isForSale ? "#22c55e" : "#71717a",
            }}
          >
            {isForSale
              ? "The domain name is for sale"
              : "The website will be launched soon"}
          </p>
        </div>
      </div>

      <div tw="absolute flex inset-y-0 w-px bg-zinc-200 left-16" />
      <div tw="absolute flex inset-y-0 w-px bg-zinc-200 right-16" />
      <div tw="absolute flex inset-x-0 h-px bg-zinc-200 top-16" />
      <div tw="absolute flex inset-x-0 h-px bg-zinc-200 bottom-16" />

      <div tw="absolute flex bottom-16 right-16">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" width={192} height={68}>
          <path d="M14 42 C26 27 39 28 42 46 L53 91 C61 65 75 31 91 16 M89 87 Q101 68 106 58 Q99 80 104 86 Q112 91 122 77 M107 43 L109 39 M155 58 C145 46 127 61 125 75 C122 91 140 94 157 78 M171 34 Q163 59 156 78 Q150 94 167 87 L179 76 M146 56 Q166 54 183 51 M201 57 C186 47 176 65 177 78 C178 94 196 91 205 74 Q213 55 201 57 M207 69 Q218 73 226 60 M226 58 L218 88 Q228 64 243 58 Q252 54 253 65 M248 86 Q272 85 299 94" fill="none" stroke="#18181b" strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "GeistSans",
          data: geistMedium,
          weight: 500,
        },
        {
          name: "GeistSans",
          data: geistSemiBold,
          weight: 600,
        },
      ],
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=31536000, immutable",
      },
    }
  )
}
