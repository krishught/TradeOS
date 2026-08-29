export function positionSizing(equity:number,riskPct:number,entry:number,stop:number){const risk=equity*riskPct/100,dist=Math.abs(entry-stop);const size=dist?risk/dist:0;return {riskAmount:risk,positionSize:size,notional:size*entry}}
export function rr(entry:number,stop:number,target:number){return Math.abs(target-entry)/Math.abs(entry-stop)}
