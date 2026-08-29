import {Candle} from '../../types';
export const sma=(xs:number[],n:number)=>xs.length<n?null:xs.slice(-n).reduce((a,b)=>a+b,0)/n;
export const ema=(xs:number[],n:number)=>{if(xs.length<n)return null;let e=xs.slice(0,n).reduce((a,b)=>a+b,0)/n,k=2/(n+1);for(const x of xs.slice(n))e=x*k+e*(1-k);return e};
export const rsi=(cs:Candle[],n=14)=>{if(cs.length<=n)return null;let g=0,l=0;for(let i=cs.length-n;i<cs.length;i++){let d=cs[i].close-cs[i-1].close;g+=Math.max(d,0);l+=Math.max(-d,0)}return l===0?100:100-100/(1+(g/n)/(l/n))};
export const atr=(cs:Candle[],n=14)=>{if(cs.length<n+1)return null;let a=[] as number[];for(let i=1;i<cs.length;i++)a.push(Math.max(cs[i].high-cs[i].low,Math.abs(cs[i].high-cs[i-1].close),Math.abs(cs[i].low-cs[i-1].close)));return sma(a,n)};
export const indicators=(cs:Candle[])=>{const x=cs.map(c=>c.close),e50=ema(x,50),e200=ema(x,200),r=rsi(cs),a=atr(cs),m12=ema(x,12),m26=ema(x,26);return {rsi:r,atr:a,ema50:e50,ema200:e200,macd:m12&&m26?m12-m26:null,volume:sma(cs.map(c=>c.volume),20)}};
