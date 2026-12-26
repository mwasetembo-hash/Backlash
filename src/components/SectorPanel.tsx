import type { Sector } from '../data/marketData';

interface SectorPanelProps {
  sectors: Sector[];
}

export default function SectorPanel({ sectors }: SectorPanelProps) {
  const sorted = [...sectors].sort((a, b) => b.flow - a.flow);

  return (
    <div style={{
      background: '#080e1e',
      border: '1px solid #0f2040',
      borderRadius: 8,
      padding: '12px 0',
      height: '100%',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 0,
    }}>
      <div style={{
        padding: '4px 14px 10px',
        fontSize: 10,
        color: '#4a6080',
        fontFamily: 'monospace',
        letterSpacing: 1,
        textTransform: 'uppercase',
        borderBottom: '1px solid #0f2040',
        marginBottom: 4,
      }}>
        SECTORS — FLOW
      </div>

      {sorted.map((sector, i) => {
        const isBull = sector.type === 'bullish';
        const barWidth = Math.min(100, (Math.abs(sector.flow) / 5) * 100);
        return (
          <div
            key={sector.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '5px 14px',
              gap: 8,
              borderBottom: '1px solid rgba(15,32,64,0.4)',
              transition: 'background 0.2s',
              cursor: 'default',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#0d1a30')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <span style={{
              fontSize: 10,
              color: '#2a4060',
              fontFamily: 'monospace',
              width: 16,
              textAlign: 'right',
              flexShrink: 0,
            }}>
              {i + 1}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 3,
              }}>
                <span style={{
                  fontSize: 11,
                  color: '#90a4ae',
                  fontFamily: 'monospace',
                  fontWeight: 600,
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                }}>
                  {sector.name}
                </span>
                <span style={{
                  fontSize: 10,
                  color: isBull ? '#00e676' : '#f44336',
                  fontFamily: 'monospace',
                  fontWeight: 700,
                  flexShrink: 0,
                  marginLeft: 6,
                }}>
                  {isBull ? '+' : ''}{sector.flow.toFixed(2)}%
                </span>
              </div>
              <div style={{
                height: 2,
                background: '#0a1428',
                borderRadius: 2,
                overflow: 'hidden',
              }}>
                <div style={{
                  height: '100%',
                  width: `${barWidth}%`,
                  background: isBull
                    ? 'linear-gradient(90deg, #00e676, #69f0ae)'
                    : 'linear-gradient(90deg, #f44336, #ef9a9a)',
                  borderRadius: 2,
                  transition: 'width 0.5s ease',
                }} />
              </div>
            </div>
            <span style={{
              fontSize: 9,
              color: '#2a4060',
              fontFamily: 'monospace',
              flexShrink: 0,
            }}>
              {sector.stockCount}F
            </span>
          </div>
        );
      })}
    </div>
  );
}
