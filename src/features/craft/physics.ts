const gravity=9.81
const net=1.37
const tableLength=net*2
const startHeight=.24
const radius=.02
const netHeight=.1525

// An intentionally simple side view. Positive spin adds downward acceleration.
export function shot(speed:number,angle:number,spin:number){
  const radians=angle*Math.PI/180
  const vx=speed*Math.cos(radians),vy=speed*Math.sin(radians)
  const acceleration=gravity+spin*2.4
  const height=(x:number)=>startHeight+vy*x/vx-acceleration*(x/vx)**2/2
  const landing=vx*(vy+Math.sqrt(vy**2+2*acceleration*(startHeight-radius)))/acceleration
  const clearance=height(net)-radius-netHeight
  const result=landing<net?"本方落台":clearance<=0?"触网":landing>tableLength?"出界":"上台"
  const end=Math.min(result==="触网"?net:landing,3.12)
  return {height,landing,clearance,result,end}
}

export function transfer(gb:number,mbps:number,percent:number){
  const rate=mbps*percent/800
  const seconds=Math.ceil(gb*1000/rate)
  return {rate,seconds}
}

export function duration(seconds:number){
  const hours=Math.floor(seconds/3600)
  const minutes=Math.floor(seconds%3600/60)
  return [hours?hours+" 小时":"",minutes?minutes+" 分":"",seconds%60?seconds%60+" 秒":""].filter(Boolean).join(" ")
}
