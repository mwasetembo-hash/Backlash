interface InflowBarProps {
  bullCount: number;
  bearCount: number;
}

export default function InflowBar({ bullCount, bearCount }: InflowBarProps) {
  const total = bullCount + bearCount;
  const bars = 20;
  const bullBars = Math.round((bullCount / total) * bars);

  return (
    <div style={{
      background: '#080e1e',
      border: '1px solid #0f2040',
      borderRadius: 8,
      padding: '10px 14px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 9, color: '#4a6080', fontFamily: 'monospace', letterSpacing: 1 }}>
          SECTORS WITH NET INFLOW vs NET OUTFLOW by volume
        </span>
        <div style={{ display: 'flex', gap: 12 }}>
          <span style={{ fontSize: 9, color: '#00e676', fontFamily: 'monospace' }}>▲ INFLOW: {bullCount}</span>
          <span style={{ fontSize: 9, color: '#f44336', fontFamily: 'monospace' }}>▼ OUTFLOW: {bearCount}</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 28 }}>
        {Array.from({ length: bars }, (_, i) => {
          const isBull = i < bullBars;
          const height = 10 + Math.random() * 18;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${height}px`,
                background: isBull
                  ? 'linear-gradient(180deg, #00e676, #2e7d32)'
                  : 'linear-gradient(180deg, #f44336, #8b1a1a)',
                borderRadius: '2px 2px 0 0',
                opacity: 0.8,
              }}
            />
          );
        })}
      </div>
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, #00e676, #f44336)',
        marginTop: 2,
        borderRadius: 1,
      }} />
    </div>
  );
}
