import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'AM Digital — Studio Creativo';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#000',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              'radial-gradient(ellipse at 20% 50%, rgba(255,255,255,0.04) 0%, transparent 70%)',
          }}
        />
        <div
          style={{
            fontSize: 18,
            fontWeight: 500,
            color: 'rgba(255,255,255,0.35)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: 24,
          }}
        >
          Studio Creativo
        </div>
        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            color: '#fff',
            lineHeight: 1,
            marginBottom: 24,
          }}
        >
          AM Digital
        </div>
        <div
          style={{
            fontSize: 28,
            color: 'rgba(255,255,255,0.45)',
            lineHeight: 1.4,
          }}
        >
          Web Design · Development · Branding
        </div>
      </div>
    ),
    { ...size }
  );
}
