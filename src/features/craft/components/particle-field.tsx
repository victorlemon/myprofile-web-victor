"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play, RotateCcw } from "lucide-react"

import { GLYPH_PATH } from "@/features/portfolio/components/anx-mark-solid-geometry"

const modes = ["星环", "字阵", "潮汐"]
const count = 3200
const tau = Math.PI * 2

function createField(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const glyph = new Path2D(GLYPH_PATH)
  let seed = 113
  function rand() {
    seed = (Math.imul(1664525,seed)+1013904223) >>> 0
    return seed / 4294967296
  }
  const dots = Array.from({ length: count }, (_,i)=>{
    let x, y
    do {
      x = rand()*800
      y = rand()*256
    } while(!ctx.isPointInPath(glyph,x,y))
    const latitude = 1-2*(i+.5)/count
    return {
      letterX:(x-400)*.74, letterY:(y-128)*.74, latitude,
      radius: Math.sqrt(1-latitude*latitude),
      angle: i*2.39996, ring: 128+rand()**1.7*167, jitter:rand()-.5,
      x:(rand()-.5)*860, y:(rand()-.5)*430, alpha:rand(),
    }
  })
  const stars=Array.from({length:230},()=>[rand()*800,rand()*420,rand()])
  const colors=["#97f5ff","#65acff","#a899ff","#ffe6ad"]
  const sprites=colors.map(color=>{
    const tile=document.createElement("canvas")
    tile.width=tile.height=32
    const pen=tile.getContext("2d")!
    const light=pen.createRadialGradient(16,16,0,16,16,16)
    light.addColorStop(0,"#ffffff")
    light.addColorStop(.18,color)
    light.addColorStop(.32,color+"55")
    light.addColorStop(1,color+"00")
    pen.fillStyle=light
    pen.fillRect(0,0,32,32)
    return tile
  })

  const reduced=matchMedia("(prefers-reduced-motion: reduce)")
  let tick=0, last=0, frame=0, visible=false, mode=0, paused=reduced.matches
  let px=0, py=0, pointer=false, pulse=0
  function draw(now:number, snap=false) {
    const dt=Math.min(45,now-last)
    last=now
    if(!paused) tick+=dt*.001
    const t=tick
    const approach=snap?1:1-Math.exp(-dt/145)
    ctx!.clearRect(0,0,800,420)
    ctx!.globalCompositeOperation="lighter"
    ctx!.fillStyle="#c0e4ff"
    for(const [x,y,a] of stars){
      ctx!.globalAlpha=.25+.25*Math.sin(t*1.2+x)+a*.33
      ctx!.fillRect(x,y,.6+a,.6+a)
    }
    const tilt=-.27+.065*Math.sin(t*.53)
    const cos=Math.cos(tilt),sin=Math.sin(tilt)
    for(let i=0;i<dots.length;i++){
      const p=dots[i]
      let x,y,z
      if(mode===0){
        const outer=i%5<2
        const r=outer?p.ring:99*p.radius
        const phase=p.angle+t*(outer?36/p.ring:.26)
        const u=r*Math.cos(phase)
        z=r*Math.sin(phase)
        const v=(outer?p.jitter*10:98*p.latitude)+z*.235
        if(outer && z<0 && u*u+v*v<9801) z=-400
        x=u*cos-v*sin
        y=u*sin+v*cos
      }else if(mode===1){
        x=p.letterX+3*Math.cos(t*1.5+p.angle)
        y=p.letterY+3*Math.sin(t*1.5+p.angle)
        z=85*Math.sin(t*2+x*.02)+20*p.jitter
      }else{
        const row=(i%40)/39
        x=(Math.floor(i/40)-39.5)*(8+row*3)
        y=(row-.5)*158+49*Math.sin(x*.014+t+row*3)+30*Math.cos(x*.023-t*1.1+row*6)
        z=(row-.5)*300
      }
      const dx=x-px, dy=y-py
      if((pointer || pulse>0) && !paused){
        const distance=Math.sqrt(dx*dx+dy*dy)+1
        const force=(pointer?44*Math.max(0,1-distance/96)**2:0)+pulse*Math.max(0,1-distance/315)
        x+=dx/distance*force
        y+=dy/distance*force
      }
      p.x+=(x-p.x)*approach
      p.y+=(y-p.y)*approach
      if(z===-400) continue
      const size=3.3+4*p.alpha+z*.006
      ctx!.globalAlpha=Math.max(.14,Math.min(1,.53+z*.002+p.alpha*.31))
      const color=mode===0&&i%5<2?3:p.x< -70?0:p.x>100?2:1
      ctx!.drawImage(sprites[color],400+p.x-size/2,210+p.y-size/2,size,size)
    }
    pulse=Math.max(0,pulse-dt*.4)
  }
  function loop(now:number){
    if(now-last>=1000/40)draw(now)
    frame=requestAnimationFrame(loop)
  }
  function sync(){
    cancelAnimationFrame(frame)
    last=performance.now()
    draw(last,paused)
    if(visible&&!paused&&!document.hidden)frame=requestAnimationFrame(loop)
  }
  const resize=new ResizeObserver(()=>{
    const width=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))
    if(!width)return
    canvas.width=width
    canvas.height=Math.round(width*420/800)
    ctx.setTransform(width/800,0,0,canvas.height/420,0,0)
    draw(performance.now(),true)
  })
  resize.observe(canvas)
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
  observer.observe(canvas)
  function point(event:PointerEvent){
    const rect=canvas.getBoundingClientRect()
    px=(event.clientX-rect.left)*800/rect.width-400
    py=(event.clientY-rect.top)*420/rect.height-210
    pointer=true
  }
  function burst(event:PointerEvent){point(event);pulse=200}
  function leave(){pointer=false}
  canvas.addEventListener("pointermove",point)
  canvas.addEventListener("pointerdown",burst)
  canvas.addEventListener("pointerleave",leave)
  document.addEventListener("visibilitychange",sync)
  return {
    set(index:number,stop:boolean){mode=index;paused=stop;sync()},
    burst(){px=py=0;pulse=220},
    destroy(){
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      canvas.removeEventListener("pointermove",point)
      canvas.removeEventListener("pointerdown",burst)
      canvas.removeEventListener("pointerleave",leave)
      document.removeEventListener("visibilitychange",sync)
    }
  }
}

export function ParticleField(){
  const canvas=useRef<HTMLCanvasElement>(null)
  const field=useRef<ReturnType<typeof createField>>(undefined)
  const [mode,setMode]=useState(0)
  const [paused,setPaused]=useState(false)
  useEffect(()=>{
    field.current=createField(canvas.current!)
    const motion=matchMedia("(prefers-reduced-motion: reduce)")
    const change=()=>setPaused(motion.matches)
    change()
    motion.addEventListener("change",change)
    return ()=>{field.current?.destroy();motion.removeEventListener("change",change)}
  },[])
  useEffect(()=>{field.current?.set(mode,paused)},[mode,paused])
  return (
    <div className="relative isolate overflow-hidden bg-[#050914] text-white scheme-dark">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_46%_45%,#10365b,transparent_59%),radial-gradient(ellipse_at_75%_55%,#221945,transparent_55%)]" />
      <div className="pointer-events-none absolute inset-x-4 top-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-sky-100/80 sm:inset-x-6 sm:top-5 sm:text-xs">
        <span>V / PARTICLES</span><span>3,200 PTS</span>
      </div>
      <canvas ref={canvas} width={800} height={420} className="block aspect-800/420 w-full cursor-crosshair touch-pan-y" role="img" aria-label={"动态粒子画布 · "+modes[mode]+"，移动指针推开粒子，轻触画布让粒子散开"}/>
      <div className="flex items-center justify-between gap-1 px-3 pb-3 sm:absolute sm:inset-x-5 sm:bottom-4 sm:p-0">
        <div className="flex rounded-full border border-white/15 bg-black/25 p-1 backdrop-blur-sm" role="group" aria-label="粒子形态">
          {modes.map((name,i)=><button type="button" key={name} aria-pressed={i===mode} onClick={()=>setMode(i)} className="cursor-pointer rounded-full px-3 py-2 text-xs text-white/75 transition-colors hover:text-white aria-pressed:bg-white aria-pressed:text-slate-950 sm:px-4">{name}</button>)}
        </div>
        <div className="flex gap-1">
          <button type="button" disabled={paused} className="grid size-10 cursor-pointer place-content-center rounded-full hover:bg-white/10 disabled:opacity-30" title="散开再重组" aria-label="散开再重组" onClick={()=>field.current?.burst()}><RotateCcw className="size-4"/></button>
          <button type="button" className="grid size-10 cursor-pointer place-content-center rounded-full border border-white/25 hover:bg-white/10" aria-label={paused?"播放粒子动画":"暂停粒子动画"} onClick={()=>setPaused(!paused)}>{paused?<Play className="size-4"/>:<Pause className="size-4"/>}</button>
        </div>
      </div>
    </div>
  )
}
