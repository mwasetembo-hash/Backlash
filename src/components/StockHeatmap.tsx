import type { Stock } from '../data/marketData';

interface StockHeatmapProps {
  stocks: Stock[];
  onSelectStock: (stock: Stock) => void;
}

function getColor(change: number): string {
  if (change > 3) return '#1b5e20';
  if (change > 1.5) return '#2e7d32';
  if (change > 0.5) return '#388e3c';
  if (change > 0) return '#43a047';
  if (change > -0.5) return '#c62828';
  if (change > -1.5) return '#b71c1c';
  if (change > -3) return '#8b1a1a';
  if (change > -5) return '#6a1313';
  return '#4a0e0e';
}

function getTextColor(change: number): string {
  if (Math.abs(change) > 2) return '#ffffff';
  return '#e0e0e0';
}

function formatInstrumentPrice(price: number, quote?: string): string {
  const prefix = quote === 'USDT' ? '$' : quote === 'INR' ? '₹' : '';
  return `${prefix}${price.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
}

export default function StockHeatmap({ stocks, onSelectStock }: StockHeatmapProps) {
  const sorted = [...stocks].sort((a, b) => b.change - a.change);

  return (
    <div style={{
      background: '#080e1e',
      border: '1px solid #0f2040',
      borderRadius: 8,
      padding: 12,
      height: '100%',
      overflowY: 'auto',
    }}>
      <div style={{
        fontSize: 10,
        color: '#4a6080',
        fontFamily: 'monospace',
        letterSpacing: 1,
        textTransform: 'uppercase',
        marginBottom: 10,
        borderBottom: '1px solid #0f2040',
        paddingBottom: 8,
      }}>
        STOCKS — HEATMAP
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(88px, 1fr))',
        gap: 4,
      }}>
        {sorted.map(stock => {
          const bg = getColor(stock.change);
          const textColor = getTextColor(stock.change);
          const isBull = stock.change > 0;
          return (
            <button
              key={stock.id}
              type="button"
              title={`${stock.symbol}: ${stock.change > 0 ? '+' : ''}${stock.change}%`}
              aria-label={`Open details for ${stock.symbol}`}
              style={{
                background: bg,
                borderRadius: 4,
                padding: '6px 6px 5px',
                cursor: 'pointer',
                transition: 'transform 0.15s, opacity 0.15s',
                border: '1px solid rgba(255,255,255,0.05)',
                position: 'relative',
                overflow: 'hidden',
                textAlign: 'left',
                font: 'inherit',
                color: 'inherit',
                width: '100%',
              }}
              onClick={() => onSelectStock(stock)}
              onMouseEnter={event => {
                event.currentTarget.style.transform = 'scale(1.04)';
                event.currentTarget.style.zIndex = '10';
                event.currentTarget.style.boxShadow = `0 0 12px ${isBull ? 'rgba(0,230,118,0.4)' : 'rgba(244,67,54,0.4)'}`;
              }}
              onMouseLeave={event => {
                event.currentTarget.style.transform = 'scale(1)';
                event.currentTarget.style.zIndex = '1';
                event.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace', marginBottom: 1 }}>
                {stock.rank}
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: textColor, fontFamily: 'monospace', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {stock.symbol}
              </div>
              <div style={{ fontSize: 10, color: isBull ? '#a5d6a7' : '#ef9a9a', fontFamily: 'monospace', fontWeight: 700, marginTop: 2 }}>
                {isBull ? '+' : ''}{stock.change.toFixed(2)}%
              </div>
              <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace', marginTop: 1 }}>
                {formatInstrumentPrice(stock.price, stock.quote)}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
