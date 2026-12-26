import type { MarketView, Stock } from '../data/marketData';

interface MarketSelectorProps {
  activeView: MarketView;
  instruments: Stock[];
  onChange: (view: MarketView) => void;
}

const views: Array<{ id: MarketView; label: string; shortLabel: string; type?: Stock['instrumentType'] }> = [
  { id: 'stocks', label: 'NSE F&O', shortLabel: 'F&O', type: 'stock' },
  { id: 'indices', label: 'Indices', shortLabel: 'IDX', type: 'index' },
  { id: 'metals', label: 'Metals', shortLabel: 'METAL', type: 'metal' },
  { id: 'fx', label: 'FX Pairs', shortLabel: 'FX', type: 'fx' },
  { id: 'crypto', label: 'Crypto Pairs', shortLabel: 'CRYPTO', type: 'crypto' },
  { id: 'all', label: 'All Markets', shortLabel: 'ALL' },
];

export default function MarketSelector({ activeView, instruments, onChange }: MarketSelectorProps) {
  const countFor = (type?: Stock['instrumentType']) => type ? instruments.filter(instrument => instrument.instrumentType === type).length : instruments.length;

  return (
    <nav aria-label="Market instrument groups" style={{ background: '#080e1e', borderBottom: '1px solid #0f2040', padding: '0 16px', display: 'flex', alignItems: 'center', gap: 4, minHeight: 42, overflowX: 'auto' }}>
      <span style={{ color: '#3f5874', fontSize: 9, letterSpacing: 1, marginRight: 8, whiteSpace: 'nowrap' }}>MARKET UNIVERSE</span>
      {views.map(view => {
        const active = activeView === view.id;
        return (
          <button
            key={view.id}
            type="button"
            onClick={() => onChange(view.id)}
            aria-pressed={active}
            style={{
              border: active ? '1px solid #1b70a6' : '1px solid transparent',
              background: active ? '#0d2c47' : 'transparent',
              color: active ? '#d7f0ff' : '#66829d',
              borderRadius: 5,
              padding: '7px 10px',
              cursor: 'pointer',
              font: '700 10px monospace',
              whiteSpace: 'nowrap',
              transition: 'background 0.18s, color 0.18s, border-color 0.18s',
            }}
          >
            <span className="market-selector-label">{view.label}</span>
            <span className="market-selector-short" style={{ display: 'none' }}>{view.shortLabel}</span>
            <span style={{ color: active ? '#6fc4f4' : '#3c5873', marginLeft: 5, fontSize: 9 }}>{countFor(view.type)}</span>
          </button>
        );
      })}
      <span style={{ marginLeft: 'auto', color: '#405b75', fontSize: 9, whiteSpace: 'nowrap' }}>SIMULATED FEED · 3s</span>
    </nav>
  );
}
