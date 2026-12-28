import type { CSSProperties } from "react"

type Floret = {
  x: number
  y: number
  size: number
  rotation: number
  palette: number
  depth: number
}

const PETAL_D =
  "M0 0 C-7 -7 -13 -16 -10 -24 C-8 -29 -3 -30 0 -28 C3 -30 8 -29 10 -24 C13 -16 7 -7 0 0 Z"
const VEIN_D = "M0 -4 C0 -11 0 -18 0 -23"
const PETAL_ANGLES = [0, 90, 180, 270]

const PETAL_STOPS = [
  ["#eef5ff", "#c2dafc", "#7f9dde"],
  ["#f1efff", "#cbc5f8", "#8b80d8"],
  ["#f6ecff", "#dac8f4", "#a187d4"],
  ["#fff0f6", "#f7c8dc", "#dc8fb3"],
  ["#f8eaf1", "#deb6d0", "#b47fa5"],
] as const

const FALLING_PETALS = [
  { x: 54, y: 66, rotation: 18, palette: 0, duration: 9, delay: 0.4 },
  { x: 202, y: 86, rotation: 62, palette: 1, duration: 11, delay: 2.6 },
  { x: 216, y: 146, rotation: 28, palette: 2, duration: 10, delay: 5.1 },
  { x: 46, y: 140, rotation: 48, palette: 3, duration: 12, delay: 1.2 },
  { x: 164, y: 28, rotation: 76, palette: 0, duration: 13, delay: 3.4 },
]

function seededRandom(seed: number) {
  let state = seed >>> 0
  return () => {
    state |= 0
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function createFlorets(): Floret[] {
  const random = seededRandom(0x5eed)
  const florets: Floret[] = []

  for (let i = 0; i < 100; i++) {
    const angle = random() * Math.PI * 2
    const distance = Math.sqrt(random()) * 0.98
    const depth = Math.sqrt(Math.max(0, 1 - distance * distance))
    const lobe =
      1 + 0.06 * Math.sin(angle * 3 + 0.9) + 0.028 * Math.sin(angle * 5 + 0.2)
    const x = 130 + Math.cos(angle) * distance * 76 * lobe
    const y = 94 + Math.sin(angle) * distance * 70 * lobe
    const size = 0.72 + depth * 0.34 + (random() - 0.5) * 0.16
    const rotation = random() * 90
    const colorRoll = random() + (1 - depth) * 0.34
    const palette =
      colorRoll < 0.4
        ? 0
        : colorRoll < 0.67
          ? 1
          : colorRoll < 0.84
            ? 2
            : colorRoll < 0.95
              ? 3
              : 4

    florets.push({ x, y, size, rotation, palette, depth })
  }

  return florets.sort((a, b) => a.depth - b.depth)
}

const FLORETS = createFlorets()

/** A leaf with a slightly serrated margin, generated from its length and width. */
function leafPath(length: number, width: number, teeth: number) {
  const steps = 32
  const top: string[] = []
  const bottom: string[] = []

  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const x = t * length
    const base = Math.sin(Math.PI * t) ** 0.82
    const serration = 1 + 0.055 * Math.sin(Math.PI * 2 * teeth * t)
    const y = width * base * serration
    top.push(`${x.toFixed(1)},${(-y).toFixed(1)}`)
    bottom.push(`${x.toFixed(1)},${y.toFixed(1)}`)
  }

  bottom.reverse()
  return `M${top.join(" L")} L${bottom.join(" L")} Z`
}

const LEAF_D = leafPath(94, 33, 6)
const LEAF_SMALL_D = leafPath(70, 24, 5)

function Leaf({
  x,
  y,
  rotate,
  scale,
  fill,
  path = LEAF_D,
}: {
  x: number
  y: number
  rotate: number
  scale: number
  fill: string
  path?: string
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d={path} fill={fill} />
      <path
        d={path}
        fill="#ffffff"
        fillOpacity="0.05"
        transform="translate(0 -1)"
      />
      <g
        fill="none"
        stroke="#dce9d4"
        strokeOpacity="0.34"
        strokeLinecap="round"
      >
        <path d="M0 0 C30 -10 64 -13 92 -4" strokeWidth="1.1" />
        <path d="M20 -4 C29 -15 40 -24 52 -29" strokeWidth="0.8" />
        <path d="M38 -7 C47 -18 58 -27 70 -32" strokeWidth="0.8" />
        <path d="M58 -9 C66 -18 74 -24 83 -27" strokeWidth="0.8" />
        <path d="M20 -4 C29 9 40 18 52 22" strokeWidth="0.8" />
        <path d="M38 -6 C47 6 58 15 70 19" strokeWidth="0.8" />
        <path d="M58 -9 C66 2 74 8 83 11" strokeWidth="0.8" />
      </g>
    </g>
  )
}

export function Hydrangea({
  className,
  idPrefix = "hg",
}: {
  className?: string
  idPrefix?: string
}) {
  const fid = (name: string) => `${idPrefix}-${name}`

  return (
    <svg
      viewBox="0 0 260 260"
      role="presentation"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <filter id={fid("blur")} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <radialGradient id={fid("wash")} cx="42%" cy="34%" r="72%">
          <stop offset="0" stopColor="#dce9fc" />
          <stop offset="0.42" stopColor="#a9c3ec" />
          <stop offset="0.78" stopColor="#788dca" />
          <stop offset="1" stopColor="#4e5c96" />
        </radialGradient>
        <radialGradient id={fid("shade")} cx="34%" cy="26%" r="78%">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#0c1731" stopOpacity="0.42" />
        </radialGradient>
        <radialGradient id={fid("center")}>
          <stop offset="0" stopColor="#faf4ce" />
          <stop offset="1" stopColor="#b09f5f" />
        </radialGradient>
        <radialGradient id={fid("shadow")}>
          <stop offset="0" stopColor="#20305f" stopOpacity="0.3" />
          <stop offset="1" stopColor="#20305f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={fid("leaf")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8aab7a" />
          <stop offset="0.5" stopColor="#537e59" />
          <stop offset="1" stopColor="#2d4f38" />
        </linearGradient>
        <linearGradient id={fid("leaf-dark")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6b8d63" />
          <stop offset="0.55" stopColor="#3d6247" />
          <stop offset="1" stopColor="#233c2c" />
        </linearGradient>
        {PETAL_STOPS.map(([light, mid, deep], index) => (
          <linearGradient
            key={index}
            id={fid(`petal-${index}`)}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0" stopColor={light} />
            <stop offset="0.55" stopColor={mid} />
            <stop offset="1" stopColor={deep} />
          </linearGradient>
        ))}
      </defs>

      <g className="hg-sway">
        <path
          d="M130 258 C127 234 134 210 130 180"
          fill="none"
          stroke="#486c49"
          strokeLinecap="round"
          strokeWidth="6"
        />
        <path
          d="M128.5 257 C125.5 234 132.5 210 128.5 180"
          fill="none"
          stroke="#a9c596"
          strokeOpacity="0.45"
          strokeLinecap="round"
          strokeWidth="1.6"
        />

        <Leaf
          x={130}
          y={190}
          rotate={196}
          scale={0.64}
          fill={`url(#${fid("leaf-dark")})`}
          path={LEAF_SMALL_D}
        />
        <Leaf
          x={128}
          y={184}
          rotate={160}
          scale={0.96}
          fill={`url(#${fid("leaf-dark")})`}
        />
        <Leaf
          x={132}
          y={182}
          rotate={19}
          scale={1}
          fill={`url(#${fid("leaf")})`}
        />

        <g filter={`url(#${fid("blur")})`}>
          <circle cx="130" cy="94" r="78" fill={`url(#${fid("wash")})`} />
          <circle cx="94" cy="78" r="42" fill="#b8cdf2" opacity="0.55" />
          <circle cx="168" cy="78" r="44" fill="#d2c2ee" opacity="0.48" />
          <circle cx="150" cy="130" r="44" fill="#b5a2df" opacity="0.42" />
        </g>

        {FLORETS.map((floret, index) => (
          <g
            key={index}
            transform={`translate(${floret.x.toFixed(1)} ${floret.y.toFixed(1)}) rotate(${floret.rotation.toFixed(1)}) scale(${floret.size.toFixed(2)})`}
          >
            <g
              className="hg-floret"
              style={{ animationDelay: `${index * 13}ms` } as CSSProperties}
            >
              <circle
                cx="1.2"
                cy="2.4"
                r="11"
                fill={`url(#${fid("shadow")})`}
              />
              {PETAL_ANGLES.map((angle, petalIndex) => (
                <g key={angle} transform={`rotate(${angle})`}>
                  <path
                    d={PETAL_D}
                    fill={`url(#${fid(`petal-${floret.palette}`)})`}
                    opacity={petalIndex % 2 === 0 ? 0.97 : 0.9}
                  />
                  <path
                    d={VEIN_D}
                    fill="none"
                    stroke="#3f548d"
                    strokeOpacity="0.12"
                    strokeLinecap="round"
                    strokeWidth="0.7"
                  />
                </g>
              ))}
              <circle r="1.7" fill={`url(#${fid("center")})`} />
              <circle r="0.65" fill="#8f7e46" opacity="0.6" />
            </g>
          </g>
        ))}

        <circle cx="130" cy="94" r="80" fill={`url(#${fid("shade")})`} />

        {FALLING_PETALS.map((petal, index) => (
          <g
            key={index}
            transform={`translate(${petal.x} ${petal.y}) rotate(${petal.rotation})`}
          >
            <g
              className="hg-petal"
              style={
                {
                  animationDuration: `${petal.duration}s`,
                  animationDelay: `${petal.delay}s`,
                } as CSSProperties
              }
            >
              <path
                d={PETAL_D}
                transform="scale(0.28)"
                fill={`url(#${fid(`petal-${petal.palette}`)})`}
              />
            </g>
          </g>
        ))}
      </g>
    </svg>
  )
}
