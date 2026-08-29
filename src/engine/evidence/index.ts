import {Evidence} from '../../types';
export type EvidenceGraph={nodes:Evidence[];positive:number;negative:number;summary:string};
export function evidenceGraph(nodes:Evidence[]):EvidenceGraph{const positive=nodes.filter(n=>n.score>0).reduce((a,n)=>a+n.score,0);const negative=Math.abs(nodes.filter(n=>n.score<0).reduce((a,n)=>a+n.score,0));return {nodes,positive,negative,summary:`${nodes.filter(n=>n.score>0).length} supporting and ${nodes.filter(n=>n.score<0).length} conflicting evidence nodes`}}
