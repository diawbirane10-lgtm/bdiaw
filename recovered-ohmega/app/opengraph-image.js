import { ImageResponse } from 'next/og';

export const alt = 'BD — Birane DIAW | Electrical Power Systems & Control Systems Engineering';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#ffffff', color: '#151515', padding: '76px 88px', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingBottom: 32, borderBottom: '2px solid #151515' }}>
          <div style={{ display: 'flex', width: 98, height: 98, borderRadius: 18, background: '#151515', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="76" height="56" viewBox="0 0 88 64" fill="none" stroke="#ffffff" strokeWidth="5">
              <path d="M8 54 V10 H26 L38 21 L26 32 H8 M26 32 L40 43 L26 54 H8"/>
              <path d="M49 10 H62 L79 27 V37 L62 54 H49 V10"/>
            </svg>
          </div>
          <div style={{ display: 'flex', fontSize: 22, letterSpacing: 3, color: '#555555' }}>ENGINEERING PORTFOLIO</div>
        </div>
        <div style={{ display: 'flex', fontSize: 82, fontWeight: 700, marginTop: 44, letterSpacing: -3 }}>Birane DIAW</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 40, lineHeight: 1.15, marginTop: 16 }}>
          <div style={{ display: 'flex' }}>Electrical Power Systems &amp;</div>
          <div style={{ display: 'flex' }}>Control Systems Engineering</div>
        </div>
        <div style={{ display: 'flex', fontSize: 23, color: '#555555', marginTop: 44 }}>b-diaw.com</div>
      </div>
    ),
    size
  );
}
