import {grams} from './model.mjs';
export const zero=n=>n<0n?0n:n;
export function measurement(p){
 const gross=grams(p.gross),ge=grams(p.grossError),tare=grams(p.tare),te=grams(p.tareError),reserve=grams(p.reserve);
 const grossLow=zero(gross-ge),grossHigh=gross+ge,tareLow=zero(tare-te),tareHigh=tare+te;
 if(grossHigh<tareLow)throw Error('Gross and tare bounds do not overlap any nonnegative filament mass. Recheck the measurements.');
 const netLow=zero(grossLow-tareHigh),netHigh=zero(grossHigh-tareLow);
 return {grossLow,grossHigh,tareLow,tareHigh,netLow,netHigh,reserve,budgetLow:zero(netLow-reserve),budgetHigh:zero(netHigh-reserve),reserveShortfallLow:zero(reserve-netHigh),reserveShortfallHigh:zero(reserve-netLow)};
}
