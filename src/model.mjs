export const WIDTHS=Object.freeze([320,480,640,800,960]),GUTTERS=Object.freeze([8,16,24,32]),COLUMNS=Object.freeze([2,3,4,5,6]);
export const DEFAULT=Object.freeze({width:640,columns:3,gutter:16,span:2,guides:true});
export function normalize(raw={}){
 const v=raw&&typeof raw==='object'?raw:{},columns=COLUMNS.includes(v.columns)?v.columns:DEFAULT.columns;
 return {width:WIDTHS.includes(v.width)?v.width:DEFAULT.width,columns,gutter:GUTTERS.includes(v.gutter)?v.gutter:DEFAULT.gutter,span:Math.max(1,Math.min(columns,Number.isInteger(v.span)?v.span:DEFAULT.span)),guides:v.guides!==false}
}
export function measure(raw){
 const v=normalize(raw),column=(v.width-(v.columns-1)*v.gutter)/v.columns,feature=column*v.span+(v.span-1)*v.gutter;
 return {column,feature,allGaps:(v.columns-1)*v.gutter,remaining:v.width-feature}
}
export function edit(raw,key,value){return ['width','columns','gutter','span','guides'].includes(key)?normalize({...normalize(raw),[key]:value}):normalize(raw)}
