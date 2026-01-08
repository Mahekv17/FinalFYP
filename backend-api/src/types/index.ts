// Types for the trading system
export interface Symbol {
  symbol: string;
  name: string;
  exchange: string;
  lot: number;
  tick: number;
  price: number;
  open: number;
  high: number;
  low: number;
  volume: number;
  change: number;
  changePercent: number;
}

export interface OHLCV {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface DepthLevel {
  price: number;
  quantity: number;
  orders: number;
}

export interface MarketDepth {
  symbol: string;
  bids: DepthLevel[];
  asks: DepthLevel[];
  timestamp: number;
}

export type OrderType = 'MARKET' | 'LIMIT' | 'STOP' | 'STOP_LIMIT';
export type OrderSide = 'BUY' | 'SELL';
export type OrderStatus = 'PENDING' | 'OPEN' | 'FILLED' | 'CANCELLED' | 'REJECTED' | 'PARTIAL';
export type OrderValidity = 'INTRADAY' | 'OVERNIGHT';

export interface Order {
  id: string;
  userId: string;
  symbol: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  price?: number;
  stopPrice?: number;
  targetPrice?: number;
  stopLoss?: number;
  status: OrderStatus;
  validity: OrderValidity;
  filledQuantity: number;
  averagePrice?: number;
  fees: number;
  timestamp: number;
  fillTimestamp?: number;
}

export interface Position {
  symbol: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  pnl: number;
  pnlPercent: number;
}

export interface Trade {
  id: string;
  orderId: string;
  userId: string;
  symbol: string;
  side: OrderSide;
  quantity: number;
  price: number;
  fees: number;
  netPnl: number;
  total: number;
  timestamp: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  balance: number;
  isAdmin?: boolean;
  createdAt: number;
}

export interface Tick {
  symbol: string;
  price: number;
  volume: number;
  timestamp: number;
}
