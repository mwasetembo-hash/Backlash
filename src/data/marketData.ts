export type FlowType = 'bullish' | 'bearish';
export type InstrumentType = 'stock' | 'index' | 'metal' | 'fx' | 'crypto';
export type MarketView = 'stocks' | 'indices' | 'metals' | 'fx' | 'crypto' | 'all';

export interface Sector {
  id: string;
  name: string;
  stockCount: number;
  flow: number;
  type: FlowType;
  color: string;
}

export interface Stock {
  id: string;
  symbol: string;
  sector: string;
  rank: number;
  change: number;
  price: number;
  volume: number;
  instrumentType?: InstrumentType;
  exchange?: string;
  quote?: string;
}

export const SECTORS: Sector[] = [
  { id: 'financials', name: 'Financials', stockCount: 34, flow: -3.21, type: 'bearish', color: '#ef5350' },
  { id: 'capital_goods', name: 'Capital Goods', stockCount: 27, flow: -2.84, type: 'bearish', color: '#ef5350' },
  { id: 'banks', name: 'Banks', stockCount: 14, flow: -4.07, type: 'bearish', color: '#ef5350' },
  { id: 'it', name: 'IT', stockCount: 11, flow: -1.95, type: 'bearish', color: '#ef5350' },
  { id: 'telecom', name: 'Telecom', stockCount: 7, flow: -2.31, type: 'bearish', color: '#ef5350' },
  { id: 'auto', name: 'Auto', stockCount: 18, flow: -3.44, type: 'bearish', color: '#ef5350' },
  { id: 'healthcare', name: 'Healthcare', stockCount: 15, flow: -3.12, type: 'bearish', color: '#ef5350' },
  { id: 'metals', name: 'Metals', stockCount: 12, flow: -4.52, type: 'bearish', color: '#ef5350' },
  { id: 'energy', name: 'Energy', stockCount: 8, flow: -4.21, type: 'bearish', color: '#ef5350' },
  { id: 'fmcg', name: 'FMCG', stockCount: 9, flow: -4.13, type: 'bearish', color: '#ef5350' },
  { id: 'cement', name: 'Cement', stockCount: 6, flow: -4.34, type: 'bearish', color: '#ef5350' },
  { id: 'consumers', name: 'Consumers', stockCount: 11, flow: -3.91, type: 'bearish', color: '#ef5350' },
  { id: 'infra', name: 'Infra', stockCount: 9, flow: -4.05, type: 'bearish', color: '#ef5350' },
  { id: 'realty', name: 'Realty', stockCount: 7, flow: -4.48, type: 'bearish', color: '#ef5350' },
  { id: 'chemicals', name: 'Chemicals', stockCount: 8, flow: -4.31, type: 'bearish', color: '#ef5350' },
];

export const STOCKS: Stock[] = [
  { id: '1', symbol: 'VOLTAS', sector: 'capital_goods', rank: 1, change: 1.32, price: 1301, volume: 2841 },
  { id: '2', symbol: 'DATAPATTNS', sector: 'it', rank: 2, change: 0.62, price: 2640, volume: 1920 },
  { id: '3', symbol: 'TITAN', sector: 'consumers', rank: 3, change: 0.37, price: 3301, volume: 3101 },
  { id: '4', symbol: 'ICICIGI', sector: 'financials', rank: 4, change: 0.69, price: 1844, volume: 2201 },
  { id: '5', symbol: 'BLUESTARCO', sector: 'capital_goods', rank: 5, change: 0.29, price: 2641, volume: 980 },
  { id: '6', symbol: 'APOLLOHOSP', sector: 'healthcare', rank: 6, change: 0.24, price: 7020, volume: 1230 },
  { id: '7', symbol: 'JSWSTEEL', sector: 'metals', rank: 7, change: 0.18, price: 891, volume: 4500 },
  { id: '8', symbol: 'COCHINSHIP', sector: 'capital_goods', rank: 8, change: -2.27, price: 1620, volume: 2100 },
  { id: '9', symbol: 'CROMPTON', sector: 'capital_goods', rank: 9, change: -2.91, price: 410, volume: 1800 },
  { id: '10', symbol: 'PIIND', sector: 'chemicals', rank: 10, change: -3.14, price: 3840, volume: 980 },
  { id: '11', symbol: 'HYUNDAI', sector: 'auto', rank: 11, change: -3.14, price: 1810, volume: 2210 },
  { id: '12', symbol: 'CUMMINSIND', sector: 'capital_goods', rank: 12, change: -2.70, price: 3210, volume: 1420 },
  { id: '13', symbol: 'CAMS', sector: 'financials', rank: 13, change: -2.13, price: 4120, volume: 820 },
  { id: '14', symbol: 'BANDHANBNK', sector: 'banks', rank: 14, change: -4.07, price: 182, volume: 8400 },
  { id: '15', symbol: 'HEROMOTOCO', sector: 'auto', rank: 15, change: -3.27, price: 4210, volume: 1900 },
  { id: '16', symbol: 'SIEMENS', sector: 'capital_goods', rank: 16, change: -3.83, price: 7110, volume: 1100 },
  { id: '17', symbol: 'OIL', sector: 'energy', rank: 17, change: -2.21, price: 441, volume: 3200 },
  { id: '18', symbol: 'ASTRAL', sector: 'capital_goods', rank: 18, change: -3.14, price: 1680, volume: 1540 },
  { id: '19', symbol: 'SBILIFE', sector: 'financials', rank: 19, change: -3.72, price: 1480, volume: 2800 },
  { id: '20', symbol: 'INDUSINDBK', sector: 'banks', rank: 20, change: -3.68, price: 980, volume: 5900 },
  { id: '21', symbol: 'LICHSGFIN', sector: 'financials', rank: 21, change: -4.71, price: 630, volume: 2400 },
  { id: '22', symbol: 'CANBK', sector: 'banks', rank: 22, change: -3.14, price: 101, volume: 9800 },
  { id: '23', symbol: 'TATACONSUM', sector: 'fmcg', rank: 23, change: -2.94, price: 920, volume: 2100 },
  { id: '24', symbol: 'DIVISLAB', sector: 'healthcare', rank: 24, change: 0.65, price: 5810, volume: 1200 },
  { id: '25', symbol: 'BHARTIARTL', sector: 'telecom', rank: 25, change: -2.31, price: 1640, volume: 3200 },
  { id: '26', symbol: 'HINDUNILVR', sector: 'fmcg', rank: 26, change: -4.21, price: 2340, volume: 1800 },
  { id: '27', symbol: 'TATASTEEL', sector: 'metals', rank: 27, change: -4.52, price: 148, volume: 12000 },
  { id: '28', symbol: 'POWERGRID', sector: 'energy', rank: 28, change: -3.98, price: 310, volume: 4200 },
  { id: '29', symbol: 'NTPC', sector: 'energy', rank: 29, change: -4.11, price: 342, volume: 5800 },
  { id: '30', symbol: 'COALINDIA', sector: 'metals', rank: 30, change: -3.76, price: 410, volume: 4100 },
  { id: '31', symbol: 'AXISBANK', sector: 'banks', rank: 31, change: -3.95, price: 1080, volume: 6200 },
  { id: '32', symbol: 'HDFCBANK', sector: 'banks', rank: 32, change: -2.84, price: 1740, volume: 8800 },
  { id: '33', symbol: 'ICICIBANK', sector: 'banks', rank: 33, change: -2.11, price: 1240, volume: 7400 },
  { id: '34', symbol: 'RELIANCE', sector: 'energy', rank: 34, change: -1.92, price: 2840, volume: 5100 },
  { id: '35', symbol: 'INFY', sector: 'it', rank: 35, change: -1.95, price: 1920, volume: 3800 },
  { id: '36', symbol: 'TCS', sector: 'it', rank: 36, change: -1.42, price: 4210, volume: 2900 },
].map(stock => ({ ...stock, instrumentType: 'stock' as const, exchange: 'NSE', quote: 'INR' }));

export const ADDITIONAL_INSTRUMENTS: Stock[] = [
  { id: 'idx-1', symbol: 'NIFTY 50', sector: 'indices', rank: 1, change: 0.68, price: 23634, volume: 8420, instrumentType: 'index', exchange: 'NSE', quote: 'INR' },
  { id: 'idx-2', symbol: 'BANK NIFTY', sector: 'indices', rank: 2, change: -0.42, price: 56320, volume: 6150, instrumentType: 'index', exchange: 'NSE', quote: 'INR' },
  { id: 'idx-3', symbol: 'FINNIFTY', sector: 'indices', rank: 3, change: -0.18, price: 26880, volume: 3890, instrumentType: 'index', exchange: 'NSE', quote: 'INR' },
  { id: 'idx-4', symbol: 'MIDCAP 100', sector: 'indices', rank: 4, change: 0.92, price: 55340, volume: 3120, instrumentType: 'index', exchange: 'NSE', quote: 'INR' },
  { id: 'idx-5', symbol: 'INDIA VIX', sector: 'indices', rank: 5, change: 2.31, price: 14.86, volume: 2710, instrumentType: 'index', exchange: 'NSE', quote: 'INR' },
  { id: 'metal-1', symbol: 'GOLD', sector: 'metals', rank: 1, change: 0.38, price: 71245, volume: 1820, instrumentType: 'metal', exchange: 'MCX', quote: 'INR' },
  { id: 'metal-2', symbol: 'SILVER', sector: 'metals', rank: 2, change: -0.74, price: 82410, volume: 2360, instrumentType: 'metal', exchange: 'MCX', quote: 'INR' },
  { id: 'metal-3', symbol: 'CRUDE OIL', sector: 'metals', rank: 3, change: -1.12, price: 5842, volume: 3180, instrumentType: 'metal', exchange: 'MCX', quote: 'INR' },
  { id: 'metal-4', symbol: 'COPPER', sector: 'metals', rank: 4, change: 0.56, price: 812, volume: 1160, instrumentType: 'metal', exchange: 'MCX', quote: 'INR' },
  { id: 'metal-5', symbol: 'NATURAL GAS', sector: 'metals', rank: 5, change: -2.08, price: 286, volume: 2030, instrumentType: 'MCX', exchange: 'INR' },
  { id: 'fx-1', symbol: 'USD/INR', sector: 'fx', rank: 1, change: 0.09, price: 83.42, volume: 4910, instrumentType: 'fx', exchange: 'NSE', quote: 'INR' },
  { id: 'fx-2', symbol: 'EUR/INR', sector: 'fx', rank: 2, change: -0.12, price: 90.61, volume: 1840, instrumentType: 'fx', exchange: 'NSE', quote: 'INR' },
  { id: 'fx-3', symbol: 'GBP/INR', sector: 'fx', rank: 3, change: 0.21, price: 106.42, volume: 1290, instrumentType: 'fx', exchange: 'NSE', quote: 'INR' },
  { id: 'fx-4', symbol: 'JPY/INR', sector: 'fx', rank: 4, change: -0.06, price: 0.58, volume: 960, instrumentType: 'fx', exchange: 'NSE', quote: 'INR' },
  { id: 'crypto-1', symbol: 'BTC/USDT', sector: 'crypto', rank: 1, change: 1.84, price: 104820, volume: 9280, instrumentType: 'crypto', exchange: 'GLOBAL', quote: 'USDT' },
  { id: 'crypto-2', symbol: 'ETH/USDT', sector: 'crypto', rank: 2, change: 0.92, price: 3820, volume: 7420, instrumentType: 'crypto', exchange: 'GLOBAL', quote: 'USDT' },
  { id: 'crypto-3', symbol: 'SOL/USDT', sector: 'crypto', rank: 3, change: -0.38, price: 218, volume: 4310, instrumentType: 'crypto', exchange: 'GLOBAL', quote: 'USDT' },
  { id: 'crypto-4', symbol: 'XRP/USDT', sector: 'crypto', rank: 4, change: -1.12, price: 2.14, volume: 3650, instrumentType: 'crypto', exchange: 'GLOBAL', quote: 'USDT' },
  { id: 'crypto-5', symbol: 'BNB/USDT', sector: 'crypto', rank: 5, change: 0.27, price: 693, volume: 2280, instrumentType: 'crypto', exchange: 'GLOBAL', quote: 'USDT' },
];

export const MARKET_INSTRUMENTS = [...STOCKS, ...ADDITIONAL_INSTRUMENTS];

export function simulateTick(stocks: Stock[]): Stock[] {
  return stocks.map(s => {
    const delta = (Math.random() - 0.5) * 0.08;
    const newChange = Math.max(-9.9, Math.min(9.9, s.change + delta));
    return { ...s, change: parseFloat(newChange.toFixed(2)) };
  });
}

export function getMarketStats(stocks: Stock[]) {
  const bullish = stocks.filter(s => s.change > 0).length;
  const bearish = stocks.filter(s => s.change < 0).length;
  return { bullish, bearish, total: stocks.length };
}
