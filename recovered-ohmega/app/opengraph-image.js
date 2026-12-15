import { ImageResponse } from 'next/og';
export const alt = 'Birane Idriss DIAW — Electrical Power and Control Systems Engineering';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',background:'#fff',color:'#1e1e1e',fontFamily:'sans-serif',padding:'64px'}}>
      <div style={{display:'flex',width:106,height:106,background:'#0016d7',borderRadius:22,alignItems:'center',justifyContent:'center'}}>
        <svg width="88" height="64" viewBox="0 0 88 64" fill="none" stroke="#fff" strokeWidth="5.8" strokeLinejoin="miter"><path d="M8 54 V10 H26 L38 21 L26 32 H8 M26 32 L40 43 L26 54 H8"/><path d="M49 10 H62 L79 27 V37 L62 54 H49 V10"/></svg>
      </div>
      <div style={{display:'flex',fontSize:68,fontWeight:700,letterSpacing:-2,marginTop:28}}>Birane Idriss DIAW</div>
      <div style={{display:'flex',flexDirection:'column',alignItems:'center',fontSize:37,lineHeight:1.25,color:'#0016d7',marginTop:18}}>
        <div style={{display:'flex'}}>Electrical Power and</div>
        <div style={{display:'flex'}}>Control Systems Engineering</div>
      </div>
    </div>,size
  );
}
