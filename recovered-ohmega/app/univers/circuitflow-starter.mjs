// CircuitFlow 03.1 / 03.2 — independently implemented discrete model.
 // Q1 switches power; Q2 supplies the 24 V command branch.
 // Q2 auxiliary NO, S0 NC, F1 NC, S1 NO || K1 NO, then K1 coil.
export const initialStarter = Object.freeze({q1:true,q2:true,trip:false,k1:false});
export function starterStep(previous,event) {
  const s={...previous};
  if(event==='reset') return {...initialStarter};
  if(event==='q1') s.q1=!s.q1;
  if(event==='q2') s.q2=!s.q2;
  if(event==='f1') s.trip=!s.trip;
  s.k1=s.q2&&!s.trip&&event!=='stop'&&(previous.k1||event==='start');
  return s;
}
export function starterOutputs(s) {
  return {supply24:s.q2,commandReady:s.q2&&!s.trip,coil:s.k1,motor:s.q1&&s.k1};
}
