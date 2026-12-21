import { ImageResponse } from 'next/og'

export const alt = 'Kareem Rezk — Full-Stack Developer'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#050505',
          color: '#f0e8dc',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '8px',
            background: '#c8a86a',
          }}
        />
        <div
          style={{
            fontSize: '28px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#c8a86a',
            marginBottom: '28px',
          }}
        >
          Portfolio
        </div>
        <div
          style={{
            fontSize: '108px',
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            color: '#f0e8dc',
            marginBottom: '20px',
          }}
        >
          Kareem Rezk
        </div>
        <div
          style={{
            fontSize: '46px',
            fontWeight: 400,
            color: '#c8a86a',
            marginBottom: '44px',
          }}
        >
          Full-Stack Developer
        </div>
        <div
          style={{
            width: '96px',
            height: '2px',
            background: 'rgba(200, 168, 106, 0.55)',
            marginBottom: '32px',
          }}
        />
        <div
          style={{
            fontSize: '28px',
            color: 'rgba(240, 232, 220, 0.72)',
            letterSpacing: '0.01em',
          }}
        >
          Bilingual websites &amp; stores — Next.js · React · Supabase
        </div>
      </div>
    ),
    { ...size }
  )
}
