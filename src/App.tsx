import { useState, useEffect, useMemo, useRef } from 'react';
import MarketHeader from './components/MarketHeader';
import FlowCanvas from './components/FlowCanvas';
import SectorPanel from './components/SectorPanel';
import StockHeatmap from './components/StockHeatmap';
import InflowBar from './components/InflowBar';
import StockDetailsModal from './components/StockDetailsModal';
import MarketSelector from './components/MarketSelector';
import { MARKET_INSTRUMENTS, SECTORS, simulateTick, getMarketStats } from './data/marketData';
import type { MarketView, Stock } from './data/marketData';

export default function App() {
  const [stocks, setStocks] = useState<Stock[]>(MARKET_INSTRUMENTS);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [marketView, setMarketView] = useState<MarketView>('stocks');
  const [selectedStockId, setSelectedStockId] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setStocks(prev => simulateTick(prev));
      setLastUpdated(new Date());
    }, 3000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const visibleStocks = useMemo(() => {
    if (marketView === 'all') return stocks;
    const typeByView: Record<Exclude<MarketView, 'all'>, NonNullable<Stock['instrumentType']>> = {
      stocks: 'stock',
      indices: 'index',
      metals: 'metal',
      fx: 'fx',
      crypto: 'crypto',
    };
    const type = typeByView[marketView];
    return stocks.filter(stock => stock.instrumentType === type);
  }, [marketView, stocks]);
  const stats = getMarketStats(visibleStocks);
  const selectedStock = stocks.find(stock => stock.id === selectedStockId) ?? null;

  return (
    <div style={{
      minHeight: '100vh',
      background: '#060b18',
      color: '#e0e0e0',
      fontFamily: 'monospace',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      <MarketHeader
        bullCount={stats.bullish}
        bearCount={stats.bearish}
        total={stats.total}
        lastUpdated={lastUpdated}
        marketLabel={marketView === 'stocks' ? 'NSE F&O' : marketView === 'all' ? 'ALL MARKETS' : marketView.toUpperCase()}
      />
      <MarketSelector activeView={marketView} instruments={stocks} onChange={view => setMarketView(view)} />

      <div className="dashboard-content" style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        padding: 10,
        overflow: 'hidden',
        minHeight: 0,
      }}>
        {/* Top bar */}
        <InflowBar bullCount={stats.bullish} bearCount={stats.bearish} />

        {/* Main content */}
        <div className="market-main-grid" style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '180px 1fr 1fr',
          gap: 8,
          minHeight: 0,
          overflow: 'hidden',
        }}>
          {/* Left: Sector panel */}
          <SectorPanel sectors={SECTORS} />

          {/* Center: Flow visualization */}
          <div style={{
            background: '#060b18',
            border: '1px solid #0f2040',
            borderRadius: 8,
            overflow: 'hidden',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute',
              top: 10,
              left: 12,
              fontSize: 9,
              color: '#1a3050',
              fontFamily: 'monospace',
              letterSpacing: 1,
              textTransform: 'uppercase',
              zIndex: 2,
            }}>
              SECTORS → STOCKS  money flow
            </div>
            <FlowCanvas
              stocks={visibleStocks}
              bullCount={stats.bullish}
              bearCount={stats.bearish}
            />
          </div>

          {/* Right: Heatmap */}
          <div style={{ overflow: 'hidden' }}>
            <StockHeatmap stocks={visibleStocks} onSelectStock={stock => setSelectedStockId(stock.id)} />
          </div>
        </div>

        {/* Bottom ticker */}
        <div style={{
          background: '#080e1e',
          border: '1px solid #0f2040',
          borderRadius: 6,
          padding: '6px 14px',
          display: 'flex',
          gap: 20,
          overflowX: 'auto',
          flexShrink: 0,
        }}>
          {visibleStocks.slice(0, 15).map(s => (
            <div key={s.id} style={{
              display: 'flex',
              gap: 5,
              alignItems: 'center',
              flexShrink: 0,
            }}>
              <span style={{ fontSize: 10, color: '#546e7a', fontFamily: 'monospace' }}>{s.symbol}</span>
              <span style={{
                fontSize: 10,
                fontWeight: 700,
                color: s.change >= 0 ? '#00e676' : '#f44336',
                fontFamily: 'monospace',
              }}>
                {s.change >= 0 ? '+' : ''}{s.change.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {selectedStock && (
        <StockDetailsModal
          stock={selectedStock}
          onClose={() => setSelectedStockId(null)}
        />
      )}
    </div>
  );
}
