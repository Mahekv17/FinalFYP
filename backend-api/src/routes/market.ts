import { Router, Request, Response } from 'express';
import { marketDataService } from '../services/marketData';

const router = Router();

// Get all symbols
router.get('/symbols', (req: Request, res: Response) => {
  try {
    const symbols = marketDataService.getSymbols();
    res.json(symbols);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch symbols' });
  }
});

// Get specific symbol
router.get('/symbols/:symbol', (req: Request, res: Response) => {
  try {
    const symbol = marketDataService.getSymbol(req.params.symbol);
    if (!symbol) {
      return res.status(404).json({ error: 'Symbol not found' });
    }
    res.json(symbol);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch symbol' });
  }
});

// Search symbols
router.get('/search', (req: Request, res: Response) => {
  try {
    const query = req.query.q as string;
    if (!query) {
      return res.status(400).json({ error: 'Query parameter required' });
    }
    const results = marketDataService.searchSymbols(query);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Search failed' });
  }
});

// Get historical data
router.get('/history/:symbol', (req: Request, res: Response) => {
  try {
    const { symbol } = req.params;
    const timeframe = (req.query.timeframe as string) || '1m';
    const limit = parseInt(req.query.limit as string) || 500;

    const data = marketDataService.getHistoricalData(symbol, timeframe, limit);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch historical data' });
  }
});

// Get market depth
router.get('/depth/:symbol', (req: Request, res: Response) => {
  try {
    const depth = marketDataService.getMarketDepth(req.params.symbol);
    res.json(depth);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch market depth' });
  }
});

export default router;
