import {validate,grams} from './model.mjs';import {measurement} from './measure.mjs';
export const assess=(low,high,budgetLow,budgetHigh)=>high<=budgetLow?'within':low>budgetHigh?'exceeds':'uncertain';
export const verdict={within:'Within entered bounds',uncertain:'Uncertain under entered bounds',exceeds:'Exceeds entered range'};
export function plan(input){
 const project=validate(input),measure=measurement(project);let needLow=0n,needHigh=0n;
 const rows=project.jobs.map((j,i)=>{const estimate=grams(j.estimate),additional=grams(j.additional),allowance=(estimate*BigInt(j.overrun)+99n)/100n,low=estimate+additional,high=low+allowance;needLow+=low;needHigh+=high;return {number:i+1,name:j.name,estimate,additional,overrun:j.overrun,allowance,low,high,needLow,needHigh,balanceLow:measure.budgetLow-needHigh,balanceHigh:measure.budgetHigh-needLow,status:assess(needLow,needHigh,measure.budgetLow,measure.budgetHigh)};});
 const result={project,measure,rows,status:rows.at(-1).status,withinPrefix:rows.findIndex(r=>r.status!=='within')};if(result.withinPrefix<0)result.withinPrefix=rows.length;audit(result);return result;
}
export function audit(r){
 const p=validate(r.project),m=measurement(p);for(const key of Object.keys(m))if(r.measure[key]!==m[key])throw Error('Measurement receipt changed.');
 if(r.rows.length!==p.jobs.length)throw Error('Queue row count changed.');
 let lo=0n,hi=0n;for(let i=0;i<p.jobs.length;i++){const j=p.jobs[i],a=grams(j.estimate),b=grams(j.additional),extra=(a*BigInt(j.overrun)+99n)/100n,row=r.rows[i];lo+=a+b;hi+=a+b+extra;
 if(row.number!==i+1||row.name!==j.name||row.estimate!==a||row.additional!==b||row.overrun!==j.overrun||row.allowance!==extra||row.low!==a+b||row.high!==a+b+extra||row.needLow!==lo||row.needHigh!==hi||row.balanceLow!==m.budgetLow-hi||row.balanceHigh!==m.budgetHigh-lo||row.status!==assess(lo,hi,m.budgetLow,m.budgetHigh))throw Error('Queue arithmetic receipt changed.');}
 const prefix=r.rows.findIndex(x=>x.status!=='within');if(r.withinPrefix!==(prefix<0?r.rows.length:prefix)||r.status!==r.rows.at(-1).status)throw Error('Queue summary changed.');return true;
}
