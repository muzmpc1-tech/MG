import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Muhammad Muazzam Iqbal — Experiential Designer & Creative Production Specialist, Dubai';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #0a0a0b 0%, #16151a 60%, #221d14 100%)',
          color: '#f3eee6',
          fontFamily: 'serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 22, letterSpacing: 6, color: '#c9a96e' }}>
          DUBAI, UAE — 7+ YEARS
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 84, lineHeight: 1 }}>Muhammad Muazzam Iqbal</div>
          <div style={{ display: 'flex', fontSize: 34, marginTop: 24, color: '#e6cf9f' }}>
            Experiential Designer &amp; Creative Production Specialist
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#9d978c' }}>
          Exhibition · Interiors · 3D Visualization · Technical Design · Event Production
        </div>
      </div>
    ),
    size
  );
}
