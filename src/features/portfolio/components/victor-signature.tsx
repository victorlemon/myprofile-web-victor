"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { SIGNATURE_STROKES, VictorWordmark } from "@/components/victor-brand"

function prepareStrokes() {
  let start = 0
  const measure = document.createElementNS("http://www.w3.org/2000/svg", "path")
  return SIGNATURE_STROKES.map((d, index) => {
    measure.setAttribute("d", d)
    const length = measure.getTotalLength()
    const duration = Math.max(80, length * 3.5)
    const stroke = { path: new Path2D(d), length, start, duration }
    // The pen barely lifts between the loop of the o and the r.
    start += duration + (index === 6 || index === 7 ? 10 : 85)
    return stroke
  })
}

function useSignature(enabled = true) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const replay = useRef<() => void>(() => {})

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return

    const strokes = prepareStrokes()
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let elapsed = 0

    const draw = () => {
      context.clearRect(0, 0, 320, 112)
      for (const stroke of strokes) {
        if (elapsed <= stroke.start) break
        const t = Math.min(1, (elapsed - stroke.start) / stroke.duration)
        const progress = t - (0.45 * Math.sin(2 * Math.PI * t)) / (2 * Math.PI)
        context.setLineDash(
          t === 1 ? [] : [stroke.length * progress, stroke.length + 1]
        )
        context.stroke(stroke.path)
        if (t < 1) return true
      }
      const last = strokes[strokes.length - 1]
      return elapsed < last.start + last.duration
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 3)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round(canvas.clientHeight * ratio)
      context.setTransform(canvas.width / 320, 0, 0, canvas.height / 112, 0, 0)
      context.strokeStyle = getComputedStyle(canvas).color
      context.lineWidth = 5.5
      context.lineCap = "round"
      context.lineJoin = "round"
      draw()
    }

    const play = () => {
      cancelAnimationFrame(frame)
      const start = performance.now()
      const tick = (now: number) => {
        elapsed = Math.max(0, now - start)
        if (draw()) frame = requestAnimationFrame(tick)
      }
      tick(start)
    }

    const syncMotion = () => {
      if (!motion.matches) return play()
      cancelAnimationFrame(frame)
      elapsed = Infinity
      draw()
    }

    replay.current = syncMotion
    resize()
    syncMotion()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    const theme = new MutationObserver(resize)
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    })
    motion.addEventListener("change", syncMotion)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      theme.disconnect()
      motion.removeEventListener("change", syncMotion)
    }
  }, [enabled])

  return { canvasRef, replay }
}

export function HeaderSignature() {
  const home = usePathname() === "/"
  const { canvasRef, replay } = useSignature(home)

  return (
    <Link
      href="/"
      aria-label={home ? "回到首页顶部并重写 Victor 签名" : "Victor 首页"}
      title={home ? "点击重写 Victor" : "回到首页"}
      onClick={(event) => {
        if (
          home &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey
        ) {
          replay.current()
        }
      }}
      className="relative block aspect-320/112 h-8 shrink-0"
    >
      {home ? (
        <>
          <canvas
            ref={canvasRef}
            width={320}
            height={112}
            className="absolute inset-0 size-full text-foreground"
            aria-hidden
          />
          <noscript>
            <VictorWordmark />
          </noscript>
        </>
      ) : (
        <VictorWordmark />
      )}
    </Link>
  )
}

export function VictorSignature() {
  const { canvasRef, replay } = useSignature()

  return (
    <button
      type="button"
      className="relative flex min-h-36 w-full cursor-pointer items-center justify-center overflow-hidden bg-linear-to-br from-muted/60 to-background px-8 py-6 focus-visible:outline-2 focus-visible:-outline-offset-2 sm:min-h-48"
      aria-label="重新书写 Victor 签名"
      title="点击重写 Victor"
      onClick={() => replay.current()}
    >
      <span
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-muted-foreground)_0.7px,transparent_0.7px)] bg-size-[18px_18px] opacity-30"
        aria-hidden
      />
      <canvas
        ref={canvasRef}
        width={320}
        height={112}
        className="relative aspect-320/112 w-full max-w-md text-foreground"
        aria-hidden
      >
        <VictorWordmark />
      </canvas>
    </button>
  )
}
