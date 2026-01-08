import { Symbol, OHLCV, MarketDepth, DepthLevel, Tick } from '../types';

class MarketDataService {
  private symbols: Map<string, Symbol> = new Map();
  private historicalCache: Map<string, Map<string, OHLCV[]>> = new Map();
  private subscribers: Set<(tick: Tick) => void> = new Set();

  constructor() {
    this.initializeSymbols();
    this.generateHistoricalData();
    this.startPriceUpdates();
  }

  private initializeSymbols() {
    const symbolsData: Symbol[] = [
      { symbol: 'RELIANCE', name: 'Reliance Industries Limited', exchange: 'NSE', lot: 1, tick: 0.05, price: 2484.50, open: 2475.00, high: 2495.80, low: 2470.30, volume: 12500000, change: 9.50, changePercent: 0.38 },
      { symbol: 'TCS', name: 'Tata Consultancy Services', exchange: 'NSE', lot: 1, tick: 0.05, price: 3825.75, open: 3810.00, high: 3835.90, low: 3805.20, volume: 8200000, change: 15.75, changePercent: 0.41 },
      { symbol: 'INFY', name: 'Infosys Ltd', exchange: 'NSE', lot: 1, tick: 0.05, price: 1652.30, open: 1648.50, high: 1658.75, low: 1645.00, volume: 15600000, change: 3.80, changePercent: 0.23 },
      { symbol: 'HDFCBANK', name: 'HDFC Bank Limited', exchange: 'NSE', lot: 1, tick: 0.05, price: 1598.90, open: 1592.00, high: 1603.50, low: 1589.75, volume: 9800000, change: 6.90, changePercent: 0.43 },
      { symbol: 'ICICIBANK', name: 'ICICI Bank Limited', exchange: 'NSE', lot: 1, tick: 0.05, price: 1089.45, open: 1085.50, high: 1092.80, low: 1083.20, volume: 11200000, change: 3.95, changePercent: 0.36 },
      { symbol: 'SBIN', name: 'State Bank of India', exchange: 'NSE', lot: 1, tick: 0.05, price: 782.60, open: 778.90, high: 785.40, low: 776.30, volume: 18500000, change: 3.70, changePercent: 0.47 },
      { symbol: 'BHARTIARTL', name: 'Bharti Airtel Limited', exchange: 'NSE', lot: 1, tick: 0.05, price: 1563.20, open: 1558.75, high: 1567.90, low: 1555.40, volume: 7400000, change: 4.45, changePercent: 0.29 },
      { symbol: 'ITC', name: 'ITC Limited', exchange: 'NSE', lot: 1, tick: 0.05, price: 468.30, open: 466.50, high: 470.85, low: 465.20, volume: 22000000, change: 1.80, changePercent: 0.39 },
      { symbol: 'WIPRO', name: 'Wipro Limited', exchange: 'NSE', lot: 1, tick: 0.05, price: 298.75, open: 297.20, high: 301.50, low: 296.80, volume: 13500000, change: 1.55, changePercent: 0.52 },
      { symbol: 'TATAMOTORS', name: 'Tata Motors Limited', exchange: 'NSE', lot: 1, tick: 0.05, price: 752.40, open: 748.60, high: 756.80, low: 746.30, volume: 19800000, change: 3.80, changePercent: 0.51 },
      { symbol: 'NIFTY', name: 'Nifty 50', exchange: 'NSE', lot: 50, tick: 0.05, price: 22456.75, open: 22420.50, high: 22485.30, low: 22405.80, volume: 0, change: 36.25, changePercent: 0.16 },
      { symbol: 'BANKNIFTY', name: 'Bank Nifty', exchange: 'NSE', lot: 25, tick: 0.05, price: 48326.90, open: 48280.40, high: 48365.70, low: 48250.15, volume: 0, change: 46.50, changePercent: 0.10 },
    ];

    symbolsData.forEach(s => this.symbols.set(s.symbol, s));
  }

  private generateHistoricalData() {
    const timeframes = [
      { tf: '1s', interval: 1000, count: 300 },
      { tf: '5s', interval: 5000, count: 300 },
      { tf: '30s', interval: 30000, count: 300 },
      { tf: '1m', interval: 60000, count: 1000 },
      { tf: '5m', interval: 300000, count: 500 },
      { tf: '15m', interval: 900000, count: 400 },
      { tf: '30m', interval: 1800000, count: 400 },
      { tf: '1h', interval: 3600000, count: 300 },
      { tf: '2h', interval: 7200000, count: 250 },
      { tf: '4h', interval: 14400000, count: 200 },
      { tf: '1D', interval: 86400000, count: 500 },
      { tf: '1W', interval: 604800000, count: 200 },
    ];

    this.symbols.forEach((symbol, sym) => {
      const tfMap = new Map<string, OHLCV[]>();

      timeframes.forEach(({ tf, interval, count }) => {
        const candles: OHLCV[] = [];
        const basePrice = symbol.price;
        const now = Date.now();
        let price = basePrice * 0.95;

        for (let i = count - 1; i >= 0; i--) {
          const time = now - (i * interval);
          const volatility = 0.02;
          const trend = (count - i) / count * 0.05;

          const open = price;
          const change = (Math.random() - 0.48) * price * volatility + price * trend / count;
          price = Math.max(open + change, price * 0.95);

          const high = Math.max(open, price) * (1 + Math.random() * 0.01);
          const low = Math.min(open, price) * (1 - Math.random() * 0.01);
          const close = price;
          const volume = Math.floor(Math.random() * 1000000) + 100000;

          candles.push({ time, open, high, low, close, volume });
        }

        tfMap.set(tf, candles);
      });

      this.historicalCache.set(sym, tfMap);
    });
  }

  private startPriceUpdates() {
    setInterval(() => {
      this.symbols.forEach((symbol, sym) => {
        const volatility = 0.001;
        const change = (Math.random() - 0.5) * symbol.price * volatility;
        const newPrice = Math.max(symbol.price + change, symbol.price * 0.95);

        symbol.price = newPrice;
        symbol.high = Math.max(symbol.high, newPrice);
        symbol.low = Math.min(symbol.low, newPrice);
        symbol.change = newPrice - symbol.open;
        symbol.changePercent = (symbol.change / symbol.open) * 100;

        // Notify subscribers
        const tick: Tick = {
          symbol: sym,
          price: newPrice,
          volume: Math.floor(Math.random() * 10000) + 1000,
          timestamp: Date.now(),
        };

        this.subscribers.forEach(callback => callback(tick));
      });
    }, 500);
  }

  getSymbols(): Symbol[] {
    return Array.from(this.symbols.values());
  }

  getSymbol(symbol: string): Symbol | undefined {
    return this.symbols.get(symbol);
  }

  searchSymbols(query: string): Symbol[] {
    const q = query.toLowerCase();
    return this.getSymbols().filter(s =>
      s.symbol.toLowerCase().includes(q) ||
      s.name.toLowerCase().includes(q)
    );
  }

  getHistoricalData(symbol: string, timeframe: string = '1m', limit: number = 500): OHLCV[] {
    const tfMap = this.historicalCache.get(symbol);
    if (!tfMap) return [];

    const candles = tfMap.get(timeframe) || [];
    return candles.slice(-limit);
  }

  getMarketDepth(symbol: string): MarketDepth {
    const bids: DepthLevel[] = [];
    const asks: DepthLevel[] = [];
    const sym = this.symbols.get(symbol);
    const basePrice = sym?.price || 1000;

    for (let i = 0; i < 10; i++) {
      const bidPrice = basePrice - (i + 1) * 0.5;
      const askPrice = basePrice + (i + 1) * 0.5;
      const quantity = Math.floor(Math.random() * 5000) + 1000;
      const orders = Math.floor(Math.random() * 20) + 5;

      bids.push({ price: bidPrice, quantity, orders });
      asks.push({ price: askPrice, quantity, orders });
    }

    return { symbol, bids, asks, timestamp: Date.now() };
  }

  subscribe(callback: (tick: Tick) => void) {
    this.subscribers.add(callback);
  }

  unsubscribe(callback: (tick: Tick) => void) {
    this.subscribers.delete(callback);
  }
}

export const marketDataService = new MarketDataService();
