import { Router, Request, Response } from 'express';
import { orderService } from '../services/orderService';
import { marketDataService } from '../services/marketData';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth';

const router = Router();

// All routes require admin authentication
router.use(authenticateToken);
router.use(requireAdmin);

// Get all orders (admin view)
router.get('/orders', (req: AuthRequest, res: Response) => {
  try {
    const orders = orderService.getAllOrders();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get all trades (admin view)
router.get('/trades', (req: AuthRequest, res: Response) => {
  try {
    const trades = orderService.getAllTrades();
    res.json(trades);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trades' });
  }
});

// Get market statistics
router.get('/stats', (req: AuthRequest, res: Response) => {
  try {
    const orders = orderService.getAllOrders();
    const trades = orderService.getAllTrades();
    const symbols = marketDataService.getSymbols();

    const stats = {
      totalOrders: orders.length,
      totalTrades: trades.length,
      activeOrders: orders.filter(o => o.status === 'OPEN' || o.status === 'PENDING').length,
      filledOrders: orders.filter(o => o.status === 'FILLED').length,
      totalVolume: trades.reduce((sum, t) => sum + (t.quantity * t.price), 0),
      totalSymbols: symbols.length,
      timestamp: Date.now(),
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Get order book summary
router.get('/orderbook/:symbol', (req: AuthRequest, res: Response) => {
  try {
    const { symbol } = req.params;
    const depth = marketDataService.getMarketDepth(symbol);
    const orders = orderService.getAllOrders().filter(o => o.symbol === symbol);

    res.json({
      symbol,
      bids: depth.bids || [],
      asks: depth.asks || [],
      orders: orders.length,
      activeOrders: orders.filter(o => o.status === 'OPEN' || o.status === 'PENDING').length,
      timestamp: depth.timestamp || Date.now(),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order book' });
  }
});

// Get trading activity by symbol
router.get('/activity/:symbol', (req: AuthRequest, res: Response) => {
  try {
    const { symbol } = req.params;
    const orders = orderService.getAllOrders().filter(o => o.symbol === symbol);
    const trades = orderService.getAllTrades().filter(t => t.symbol === symbol);

    const activity = {
      symbol,
      totalOrders: orders.length,
      totalTrades: trades.length,
      volume: trades.reduce((sum, t) => sum + (t.quantity * t.price), 0),
      buyOrders: orders.filter(o => o.side === 'BUY').length,
      sellOrders: orders.filter(o => o.side === 'SELL').length,
      recentTrades: trades.slice(-20),
      recentOrders: orders.slice(-20),
    };

    res.json(activity);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch activity' });
  }
});

// Get system health
router.get('/health', (req: AuthRequest, res: Response) => {
  try {
    const health = {
      status: 'healthy',
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      timestamp: Date.now(),
    };
    res.json(health);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch health status' });
  }
});

export default router;
