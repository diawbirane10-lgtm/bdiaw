// Monochrome vector controls: never depend on platform emoji fonts.
const shapes={
  external:"M4 12 12 4M5 4h7v7",
  downRight:"M4 4l8 8M5 12h7V5",
  up:"M8 13V3M3 8l5-5 5 5",
  down:"M8 3v10M3 8l5 5 5-5",
  left:"M13 8H3m5-5L3 8l5 5",
  right:"M3 8h10M8 3l5 5-5 5",
  rotateLeft:"M2 3v5h5M2.5 8A5.5 5.5 0 1 1 5 13",
  rotateRight:"M14 3v5H9m4.5 0A5.5 5.5 0 1 0 11 13",
  menu:"M2 4h12M2 8h12M2 12h12",
  close:"m3 3 10 10M13 3 3 13"
};
export function UIIcon({name="external",className=""}){
  return <svg className={("bd-ui-icon "+className).trim()} viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={shapes[name]||shapes.external}/></svg>;
}
// Abstract signal traces, not functional electrical schematics.
const traces=["M2 8h12l4-4h10l4 4h14","M2 12h8V4h10v8h10V4h10v8h6","M2 8h7l4-5 6 10 6-10 6 10 4-5h11"];
export function SectionSignal({index=0}){
  return <svg className="bd-section-signal" viewBox="0 0 48 16" width="48" height="16" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path className="bd-trace" pathLength="1" d={traces[index%traces.length]}/><circle cx="2" cy={index%3===1?12:8} r="1.3" fill="currentColor"/><circle cx="46" cy={index%3===1?12:8} r="1.3" fill="currentColor"/></svg>;
}
