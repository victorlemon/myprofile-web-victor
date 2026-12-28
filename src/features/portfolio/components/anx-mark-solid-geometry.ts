export const VIEW_WIDTH = 800
export const VIEW_HEIGHT = 256

/** Extrusion direction and depth, in viewBox units. */
export const DEPTH_X = 26
export const DEPTH_Y = 26
export const STEPS = 14

/** How far the face retreats when pressed, as a fraction of the depth. */
export const PRESS_FRACTION = 0.62

// Half-width cells fit six letters into the original 800 x 256 face.
const LETTERS = {
  V: [
    "##.....##",
    "##.....##",
    ".##...##.",
    ".##...##.",
    "..##.##..",
    "..##.##..",
    "..#####..",
    "...###...",
  ],
  I: ["####", "####", ".##.", ".##.", ".##.", ".##.", "####", "####"],
  C: [
    ".#####.",
    "#######",
    "##...##",
    "##.....",
    "##.....",
    "##...##",
    "#######",
    ".#####.",
  ],
  T: [
    "######",
    "######",
    "..##..",
    "..##..",
    "..##..",
    "..##..",
    "..##..",
    "..##..",
  ],
  O: [
    ".#####.",
    "#######",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "#######",
    ".#####.",
  ],
  R: [
    "######.",
    "#######",
    "##...##",
    "#######",
    "######.",
    "##.###.",
    "##..###",
    "##...##",
  ],
}

function buildGlyphPath() {
  const cellWidth = 16
  const cellHeight = 32
  const gap = 2
  const paths: string[] = []
  let offset = 0

  for (const rows of Object.values(LETTERS)) {
    rows.forEach((row, y) => {
      // One outlined rectangle per horizontal run keeps the original seams.
      for (const run of row.matchAll(/#+/g)) {
        const x = (offset + run.index) * cellWidth
        const width = run[0].length * cellWidth
        paths.push(`M${x} ${y * cellHeight}h${width}v${cellHeight}h-${width}z`)
      }
    })
    offset += rows[0].length + gap
  }
  return paths.join("")
}

export const GLYPH_PATH = buildGlyphPath()

/** Offset fractions from the face (0) back to the full depth (1). */
export function getLayers() {
  return Array.from({ length: STEPS + 1 }, (_, i) => 1 - i / STEPS)
}
