import { renderBD } from '../bd-icon-render';
export const dynamic='force-static';
export async function GET(){const bytes=new Uint8Array(await renderBD(48).arrayBuffer());const ico=new Uint8Array(22+bytes.length);const v=new DataView(ico.buffer);v.setUint16(2,1,true);v.setUint16(4,1,true);ico[6]=48;ico[7]=48;v.setUint16(10,1,true);v.setUint16(12,32,true);v.setUint32(14,bytes.length,true);v.setUint32(18,22,true);ico.set(bytes,22);return new Response(ico,{headers:{'Content-Type':'image/x-icon','Cache-Control':'public, max-age=0, must-revalidate'}});}
