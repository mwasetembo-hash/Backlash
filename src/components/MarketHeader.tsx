interface MarketHeaderProps {
  bullCount: number;
  bearCount: number;
  total: number;
  lastUpdated: Date;
  marketLabel: string;
}

export default function MarketHeader({ bullCount, bearCount, total, lastUpdated, marketLabel }: MarketHeaderProps) {
  const timeStr = lastUpdated.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const bullPct = ((bullCount / total) * 100).toFixed(0);
  const bearPct = ((bearCount / total) * 100).toFixed(0);

  return (
    <div style={{
      background: 'linear-gradient(90deg, #060b18 0%, #080e22 100%)',
      borderBottom: '1px solid #0f2040',
      padding: '10px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 24,
      flexWrap: 'wrap',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'linear-gradient(135deg, #1565c0, #0d47a1)',
          border: '2px solid #1976d2',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontSize: 14, color: '#90caf9', fontWeight: 900, fontFamily: 'monospace' }}>$</span>
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#e3f2fd', fontFamily: 'monospace', letterSpacing: 0.5 }}>
            NSE MARKET FLOW
          </div>
          <div style={{ fontSize: 9, color: '#37474f', fontFamily: 'monospace', letterSpacing: 1 }}>
            FOLLOW THE MONEY
          </div>
        </div>
      </div>

      <div style={{ width: 1, height: 32, background: '#0f2040', flexShrink: 0 }} />

      {/* Stats */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, flex: 1, flexWrap: 'wrap' }}>
        <Stat label={marketLabel} value={`${total}`} color="#90caf9" />
        <Stat label="BULLISH" value={`${bullCount}`} color="#00e676" badge={`${bullPct}%`} />
        <Stat label="BEARISH" value={`${bearCount}`} color="#f44336" badge={`${bearPct}%`} />

        {/* Bull/Bear bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 160 }}>
          <span style={{ fontSize: 9, color: '#00e676', fontFamily: 'monospace', fontWeight: 700 }}>{bullPct}%</span>
          <div style={{ flex: 1, height: 6, background: '#0a1428', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${bullPct}%`,
              background: 'linear-gradient(90deg, #00e676, #4caf50)',
              borderRadius: '3px 0 0 3px',
              transition: 'width 1s ease',
            }} />
          </div>
          <span style={{ fontSize: 9, color: '#f44336', fontFamily: 'monospace', fontWeight: 700 }}>{bearPct}%</span>
        </div>
      </div>

      {/* Time */}
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: 12, color: '#78909c', fontFamily: 'monospace' }}>{timeStr}</div>
        <div style={{ fontSize: 9, color: '#263238', fontFamily: 'monospace', marginTop: 2 }}>LIVE SIM</div>
      </div>
    </div>
  );
}

function Stat({ label, value, color, badge }: { label: string; value: string; color: string; badge?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div style={{ fontSize: 9, color: '#37474f', fontFamily: 'monospace', letterSpacing: 1 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{ fontSize: 18, fontWeight: 700, color, fontFamily: 'monospace', lineHeight: 1.2 }}>{value}</span>
        {badge && <span style={{ fontSize: 9, color, fontFamily: 'monospace', opacity: 0.7 }}>{badge}</span>}
      </div>
    </div>
  );
}
