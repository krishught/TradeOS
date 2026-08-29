export type Candle={time:number;open:number;high:number;low:number;close:number;volume:number};
export type Bias='LONG'|'SHORT'|'NEUTRAL'; export type ThesisState='OBSERVING'|'FORMING'|'CONFIRMED'|'ACTIVE'|'THREATENED'|'INVALIDATED';
export type Evidence={id:string;label:string;value:string;score:number;kind:'positive'|'negative'|'neutral'};
export type Thesis={bias:Bias;state:ThesisState;confidence:number;stability:'HIGH'|'MEDIUM'|'LOW';reasons:Evidence[];risks:Evidence[];invalidation?:number;entry?:[number,number];target?:number};
export type StructureEvent={type:'BOS'|'CHOCH'|'SWEEP';time:number;price:number;direction:'BULLISH'|'BEARISH'};
export type Trade={id:number;side:'LONG'|'SHORT';entry:number;stop:number;target:number;exit:number;result:number;r:number;equityBefore:number;equityAfter:number;time:number};
