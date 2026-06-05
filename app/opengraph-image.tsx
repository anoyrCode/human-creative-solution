import { ImageResponse } from 'next/og';

export const alt = 'Human Creative Solution — Unlock Your Business Potential';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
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
          background: 'linear-gradient(135deg, #faf8f3 0%, #faf8f3 60%, #f4ecd1 100%)',
          color: '#0e0e0c',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 56, height: 2, background: '#cba447' }} />
          <span
            style={{
              fontSize: 22,
              letterSpacing: 6,
              textTransform: 'uppercase',
              color: '#8a6e22',
            }}
          >
            Human Creative Solution
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 88, lineHeight: 1.02, fontWeight: 600, letterSpacing: -2 }}>
            Unlock your
          </div>
          <div
            style={{
              fontSize: 88,
              lineHeight: 1.02,
              fontWeight: 600,
              letterSpacing: -2,
              fontStyle: 'italic',
              color: '#cba447',
            }}
          >
            business potential.
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <span style={{ fontSize: 26, color: '#57534e' }}>
            Consulting · Tax · IT · Digital Marketing
          </span>
          <span style={{ fontSize: 24, color: '#0e0e0c' }}>humancreativesolution.id</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
