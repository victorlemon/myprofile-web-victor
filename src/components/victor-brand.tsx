export const SIGNATURE_STROKES = [
  "M14 42 C26 27 39 28 42 46 L53 91 C61 65 75 31 91 16",
  "M89 87 Q101 68 106 58 Q99 80 104 86 Q112 91 122 77",
  "M107 43 L109 39",
  "M155 58 C145 46 127 61 125 75 C122 91 140 94 157 78",
  "M171 34 Q163 59 156 78 Q150 94 167 87 L179 76",
  "M146 56 Q166 54 183 51",
  "M201 57 C186 47 176 65 177 78 C178 94 196 91 205 74 Q213 55 201 57",
  "M207 69 Q218 73 226 60",
  "M226 58 L218 88 Q228 64 243 58 Q252 54 253 65",
  "M248 86 Q272 85 299 94",
] as const
export const SIGNATURE_PATH = SIGNATURE_STROKES.join(" ")
export const MARK_PATH = "M13 22 C23 9 36 12 39 29 L50 76 C58 49 75 13 91 10"

export function VictorMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 104 96"
      fill="none"
      aria-hidden
      {...props}
    >
      <path
        d={MARK_PATH}
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function VictorWordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 112"
      fill="none"
      aria-hidden
      {...props}
    >
      <path
        d={SIGNATURE_PATH}
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function getMarkSVG() {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 96" fill="none"><path d="' +
    MARK_PATH +
    '" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  )
}

export function getWordmarkSVG() {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 112" fill="none"><path d="' +
    SIGNATURE_PATH +
    '" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  )
}
