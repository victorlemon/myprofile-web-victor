"use client"

import {useId, useState} from "react"
import {motion, useReducedMotion} from "motion/react"
import {ArrowRight, HardDrive, Laptop, RotateCcw} from "lucide-react"

import {duration,shot,transfer} from "../physics"

function Dial({label,value,min,max,unit,step=1,change}:{label:string;value:number;min:number;max:number;unit:string;step?:number;change:(value:number)=>void}){
 return <label className="grid gap-2 text-sm">
  <span className="flex justify-between gap-2">{label}<span className="font-mono text-muted-foreground">{value}{unit}</span></span>
  <input className="h-5 w-full min-w-0 cursor-pointer accent-current" type="range" aria-valuetext={value+unit} value={value} min={min} max={max} step={step} onChange={event=>change(event.target.valueAsNumber)}/>
 </label>
}

export function FlightLab(){
 const [speed,setSpeed]=useState(7)
 const [angle,setAngle]=useState(8)
 const [spin,setSpin]=useState(1)
 const [replay,setReplay]=useState(0)
 const reduce=useReducedMotion()
 const {height,clearance,landing,result,end}=shot(speed,angle,spin)
 const x=(meters:number)=>68+meters*220
 const y=(meters:number)=>230-meters*220
 const arc="M"+x(0)+" "+y(height(0))+" Q"+x(end/2)+" "+y(2*height(end/2)-(height(0)+height(end))/2)+" "+x(end)+" "+y(height(end))
 const detail=result==="本方落台"?"试着提高出手角度":result==="触网"?"球没有越过网带":result==="出界"?"超出底线 "+Math.round((landing-2.74)*100)+" cm":"过网余量 "+Math.round(clearance*100)+" cm"
 return <div>
   <div className="relative bg-[#091936] text-white">
    <div className="absolute inset-x-4 top-3 flex items-center justify-between gap-2 sm:inset-x-6 sm:top-5">
      <p className="flex items-baseline gap-3"><strong className="text-lg sm:text-2xl">{result}</strong><span className="text-xs text-sky-100 sm:text-sm">{detail}</span></p>
      <button className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 px-3 py-2 text-xs hover:bg-white/15 motion-reduce:hidden" onClick={()=>setReplay(replay+1)}><RotateCcw className="size-3.5"/>重放</button>
    </div>
    <svg viewBox="0 0 768 304" role="img" aria-label={"乒乓球侧视轨迹，"+result+"，"+detail} className="w-full">
      {Array.from({length:13},(_,i)=><path key={i} d={"M"+(i*60+24)+" 0v304"} stroke="#c1eaff" strokeOpacity=".065"/>)}
      <path d="M68 230h602v12H68z" fill="#2455ea"/>
      <path d="M68 230h602M369 230v-34" stroke="white" strokeWidth="3"/>
      <path d="M126 242v62m486-62v62" stroke="#42628c" strokeWidth="12"/>
      <path d="M369 230v-33" stroke="#87cfed" strokeWidth="9" strokeDasharray="1 3"/>
      <path d={arc} fill="none" stroke="#ffba77" strokeWidth="2.5" strokeDasharray="5 6" />
      <g transform="translate(52 178) rotate(-25)"><rect x="-5" y="14" width="10" height="29" rx="4" fill="#f5c688"/><ellipse rx="11" ry="26" fill="#ff5338"/></g>
      <motion.circle key={replay} r="7" fill="#ffab46" stroke="white" strokeWidth="2" initial={{offsetDistance:reduce?"100%":"0%"}} animate={{offsetDistance:"100%"}} transition={{duration:reduce?0:1.15,ease:"linear"}} style={{offsetPath:'path("'+arc+'")'}}/>
      <text x="369" y="278" textAnchor="middle" fill="#aec7e7" fontSize="16" fontFamily="monospace">2.74 m</text>
    </svg>
   </div>
   <div className="grid gap-4 border-b border-dashed p-4 sm:grid-cols-3 sm:gap-6">
    <Dial label="初速" value={speed} min={4} max={12} step={.5} change={setSpeed} unit=" m/s"/>
    <Dial label="仰角" value={angle} min={-5} max={16} change={setAngle} unit="°"/>
    <Dial label={spin>0?"上旋":spin<0?"下旋":"无旋"} value={spin} min={-2} max={2} change={setSpin} unit=""/>
   </div>
   <p className="px-4 py-3 text-sm/6 text-muted-foreground">试试把上旋调成下旋，观察落点能差多远。这里用额外的竖直加速度简化旋转效果，只展示首次落台前的轨迹。</p>
 </div>
}

export function TransferLab(){
 const [size,setSize]=useState(10)
 const [speed,setSpeed]=useState(100)
 const [efficiency,setEfficiency]=useState(80)
 const {rate,seconds}=transfer(size,speed,efficiency)
 const id=useId()
 return <div>
   <div className="relative overflow-hidden bg-[#051c20] px-6 py-7 text-center text-emerald-50">
    <div className="absolute inset-0 bg-[radial-gradient(#4cf5bb33_0.8px,transparent_0.8px)] bg-size-[15px_15px]" />
    <div className="relative mx-auto flex max-w-md items-center justify-between gap-5 text-teal-200">
      <Laptop className="size-9"/>
      <svg viewBox="0 0 320 28" className="min-w-0 flex-1" aria-hidden>
       <defs><linearGradient id={id}><stop stopColor="#53ffd6" stopOpacity="0"/><stop offset="1" stopColor="#53ffd6"/></linearGradient></defs>
       {[4,14,24].map((n,i)=><g key={n}>
          <path d={"M0 "+n+"h320"} stroke="currentColor" strokeOpacity=".24" strokeDasharray="3 4"/>
          <motion.rect className="motion-reduce:hidden" y={n-1.5} width="62" height="3" rx="1.5" fill={"url(#"+id+")"} animate={{x:[-62,320]}} transition={{duration:2.6-Math.log10(rate+1),repeat:Infinity,ease:"linear",delay:i*.32}}/>
       </g>)}
      </svg>
      <HardDrive className="size-9"/>
    </div>
    <p className="relative mt-6 text-xs text-teal-200">预计传输时间</p>
    <output className="relative mt-2 block text-2xl font-semibold tabular-nums sm:text-4xl">{duration(seconds)}</output>
    <p className="relative mt-4 flex items-center justify-center gap-2 font-mono text-sm text-teal-200">{speed} Mbps <ArrowRight className="size-4"/> {Number(rate.toFixed(3))} MB/s</p>
   </div>
   <div className="grid gap-4 border-b border-dashed p-4 sm:grid-cols-3 sm:gap-6">
    <Dial label="文件" min={1} max={100} unit=" GB" value={size} change={setSize}/>
    <Dial label="带宽" min={10} max={1000} step={10} unit=" Mbps" value={speed} change={setSpeed}/>
    <Dial label="有效利用率" min={10} max={100} unit="%" value={efficiency} change={setEfficiency}/>
   </div>
   <p className="px-4 py-3 text-sm/6 text-muted-foreground">按 1 GB 等于 1,000 MB 估算，结果向上取整到秒。调低利用率，模拟磁盘或共享网络带来的影响。这里不会读取文件或测量你的网络。</p>
 </div>
}
