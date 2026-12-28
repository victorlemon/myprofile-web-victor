import {describe,expect,it} from "vitest"

import {shot, transfer, duration} from "./physics"

describe("side view",()=>{
 it("distinguishes misses from legal landings",()=>{
   expect(shot(4,-5,0).result).toBe("本方落台")
   expect(shot(6,4,0).result).toBe("触网")
   expect(shot(7,8,1).result).toBe("上台")
   expect(shot(10,12,0).result).toBe("出界")
 })
 it("shortens the flight with topspin",()=>{
   expect(shot(8,8,1).landing).toBeLessThan(shot(8,8,-1).landing)
   expect(shot(7,8,1).height(shot(7,8,1).landing)).toBeCloseTo(.02)
 })
})
it("uses decimal GB and accounts for transfer efficiency",()=>{
 expect(transfer(10,100,80)).toEqual({rate:10,seconds:1000})
 expect(duration(1000)).toBe("16 分 40 秒")
 expect(duration(3600)).toBe("1 小时")
 expect(duration(3661)).toBe("1 小时 1 分 1 秒")
})
