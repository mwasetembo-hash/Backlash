import { useEffect, useMemo } from 'react';
import type { Stock } from '../data/marketData';

interface StockDetailsModalProps {
  stock: Stock;
  onClose: () => void;
}

interface HistoryPoint {
  label: string;
  price: number;
}

interface OrderRow {
  time: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  value: string;
}

const historyLabels = ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30'];
const orderTimes = ['15:28:42', '15:27:18', '15:26:51', '15:24:07', '15:22:39', '15:21:04'];

function buildHistory(stock: Stock): HistoryPoint[] {
  const direction = stock.change >= 0 ? 1 : -1;
  const volatility = Math.max(0.35, Math.abs(stock.change) * 0.18);
  const seed = stock.symbol.split('').reduce((total, character) => total + character.charCodeAt(0), 0);

  return historyLabels.map((label, index) => {
    const wave = Math.sin((seed + index * 13) * 0.41) * volatility;
    const trend = direction * (index / (historyLabels.length - 1)) * Math.abs(stock.change) * 0.35;
    return { label, price: Number((stock.price * (1 + (direction * (wave + trend)) / 100)).toFixed(2)) };
  });
}

function buildOrders(stock: Stock): OrderRow[] {
  const seed = stock.symbol.split('').reduce((total, character) => total + character.charCodeAt(0), 0);
  return orderTimes.map((time, index) => {
    const side = (seed + index) % 3 === 0 ? 'BUY' : 'SELL';
    const quantity = 40 + ((seed * (index + 3)) % 18) * 10;
    const price = Number((stock.price * (1 + (index % 2 === 0 ? 1 : -1) * (0.0004 + index * 0.0001))).toFixed(2));
    const value = `${stock.quote === 'USDT' ? '$' : '₹'}${((quantity * price) / 100000).toFixed(2)}L`;
    return { time, side, quantity, price, value };
  });
}

function formatPrice(value: number, quote?: string): string {
  const prefix = quote === 'USDT' ? '$' : quote === 'INR' ? '₹' : '';
  return `${prefix}${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
}

function PriceChart({ points, positive, quote }: { points: HistoryPoint[]; positive: boolean; quote?: string }) {
  const width = 720;
  const height = 220;
  const padding = { top: 20, right: 18, bottom: 28, left: 58 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const prices = points.map(point => point.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const spread = Math.max(max - min, 1);
  const coordinates = points.map((point, index) => ({
    x: padding.left + (index / (points.length - 1)) * chartWidth,
    y: padding.top + ((max - point.price) / spread) * chartHeight,
  }));
  const linePath = coordinates.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
  const areaPath = `${linePath} L ${coordinates[coordinates.length - 1].x} ${height - padding.bottom} L ${coordinates[0].x} ${height - padding.bottom} Z`;
  const color = positive ? '#00e676' : '#f44336';

  return (
    <div style={{ overflowX: 'auto', margin: '0 -4px' }}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label="Intraday historical price chart" style={{ minWidth: 560, display: 'block' }}>
        <defs>
          <linearGradient id={`chart-fill-${positive ? 'green' : 'red'}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.26" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.5, 1].map(value => {
          const y = padding.top + value * chartHeight;
          return (
            <g key={value}>
              <line x1={padding.left} x2={width - padding.right} y1={y} y2={y} stroke="#183154" strokeWidth="1" strokeDasharray="3 5" />
              <text x={padding.left - 10} y={y + 4} textAnchor="end" fill="#58708d" fontSize="10" fontFamily="monospace">{formatPrice(max - value * spread, quote)}</text>
            </g>
          );
        })}
        <path d={areaPath} fill={`url(#chart-fill-${positive ? 'green' : 'red'})`} />
        <path d={linePath} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {coordinates.map((point, index) => (
          <g key={points[index].label}>
            <circle cx={point.x} cy={point.y} r="3.5" fill="#08111f" stroke={color} strokeWidth="2" />
            <text x={point.x} y={height - 8} textAnchor="middle" fill="#58708d" fontSize="10" fontFamily="monospace">{points[index].label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function StockDetailsModal({ stock, onClose }: StockDetailsModalProps) {
  const history = useMemo(() => buildHistory(stock), [stock.symbol, stock.price, stock.change]);
  const orders = useMemo(() => buildOrders(stock), [stock.symbol, stock.price, stock.quote]);
  const positive = stock.change >= 0;
  const buyOrders = orders.filter(order => order.side === 'BUY').length;
  const sellOrders = orders.length - buyOrders;
  const buyPressure = Math.round((buyOrders / orders.length) * 100);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }} style={{ position: 'fixed', inset: 0, zIndex: 50, padding: 20, background: 'rgba(1, 5, 12, 0.82)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflowY: 'auto' }}>
      <section role="dialog" aria-modal="true" aria-labelledby="stock-details-title" style={{ width: 'min(880px, 100%)', maxHeight: 'calc(100vh - 40px)', overflowY: 'auto', background: '#091322', border: '1px solid #1a3d66', borderRadius: 12, boxShadow: '0 24px 80px rgba(0,0,0,0.6), 0 0 40px rgba(20,100,180,0.12)', color: '#e0e0e0' }}>
        <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid #15304f', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h2 id="stock-details-title" style={{ fontSize: 23, lineHeight: 1.2, color: '#f4f8fb', letterSpacing: 0.5 }}>{stock.symbol}</h2>
              <span style={{ fontSize: 10, color: '#78909c', border: '1px solid #254462', padding: '4px 7px', borderRadius: 4 }}>{stock.sector.replace('_', ' ').toUpperCase()}</span>
              <span style={{ fontSize: 10, color: '#78909c' }}>{stock.exchange} · RANK #{stock.rank}</span>
            </div>
            <div style={{ marginTop: 7, display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span style={{ fontSize: 20, color: '#dce8f2', fontWeight: 700 }}>{formatPrice(stock.price, stock.quote)}</span>
              <span style={{ fontSize: 13, color: positive ? '#00e676' : '#f44336', fontWeight: 700 }}>{positive ? '+' : ''}{stock.change.toFixed(2)}% today</span>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close stock details" style={{ width: 34, height: 34, borderRadius: 7, border: '1px solid #254462', background: '#0e2035', color: '#b9d3e8', fontSize: 22, lineHeight: 1, cursor: 'pointer' }}>×</button>
        </div>

        <div style={{ padding: '16px 20px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, gap: 12, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 10, color: '#62809d', letterSpacing: 1 }}>PRICE ACTION</div>
              <div style={{ fontSize: 12, color: '#b5c8d8', marginTop: 4 }}>Intraday · 10:00 — 15:30</div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['1D', '1W', '1M'].map((range, index) => <span key={range} style={{ fontSize: 10, padding: '5px 8px', borderRadius: 4, color: index === 0 ? '#d8fbe8' : '#6d859d', background: index === 0 ? '#123b2a' : '#0d1d31', border: `1px solid ${index === 0 ? '#1a8050' : '#183451'}` }}>{range}</span>)}
            </div>
          </div>
          <div style={{ background: '#07101d', border: '1px solid #102a48', borderRadius: 8, padding: '10px 8px 0' }}>
            <PriceChart points={history} positive={positive} quote={stock.quote} />
          </div>
        </div>

        <div style={{ padding: '16px 20px 20px' }}>
          <div style={{ fontSize: 10, color: '#62809d', letterSpacing: 1, marginBottom: 10 }}>RECENT ORDER FLOW</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8, marginBottom: 14 }}>
            <Metric label="BUY PRESSURE" value={`${buyPressure}%`} color="#00e676" />
            <Metric label="BUY ORDERS" value={`${buyOrders}`} color="#70e8a9" />
            <Metric label="SELL ORDERS" value={`${sellOrders}`} color="#f44336" />
            <Metric label="TOTAL VOLUME" value={`${stock.volume.toLocaleString()}K`} color="#90caf9" />
          </div>
          <div style={{ display: 'flex', height: 5, borderRadius: 3, overflow: 'hidden', background: '#321518', marginBottom: 12 }}>
            <div style={{ width: `${buyPressure}%`, background: '#00c853' }} />
            <div style={{ flex: 1, background: '#d32f2f' }} />
          </div>
          <div style={{ border: '1px solid #102a48', borderRadius: 8, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr 1fr 1fr 0.8fr', gap: 8, padding: '9px 12px', background: '#0d1c30', color: '#63809c', fontSize: 9, letterSpacing: 0.7 }}>
              <span>TIME</span><span>SIDE</span><span>QUANTITY</span><span>PRICE</span><span>VALUE</span>
            </div>
            {orders.map(order => (
              <div key={`${order.time}-${order.side}`} style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr 1fr 1fr 0.8fr', gap: 8, padding: '10px 12px', borderTop: '1px solid #10243d', fontSize: 10, color: '#b9ccdc', alignItems: 'center' }}>
                <span>{order.time}</span>
                <span style={{ color: order.side === 'BUY' ? '#00e676' : '#f44336', fontWeight: 700 }}>{order.side}</span>
                <span>{order.quantity.toLocaleString()}</span>
                <span>{formatPrice(order.price, stock.quote)}</span>
                <span style={{ color: '#84a4bf' }}>{order.value}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 10, color: '#536d85', fontSize: 9 }}>Order flow is simulated for this market-flow dashboard.</div>
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div style={{ background: '#0d1c30', border: '1px solid #153653', borderRadius: 6, padding: '9px 10px' }}>
      <div style={{ color: '#5f7b95', fontSize: 8, letterSpacing: 0.6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</div>
      <div style={{ color, fontSize: 15, fontWeight: 700, marginTop: 4 }}>{value}</div>
    </div>
  );
}
