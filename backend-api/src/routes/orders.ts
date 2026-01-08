import { Router, Request, Response } from 'express';
import { orderService } from '../services/orderService';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { OrderType, OrderSide, OrderValidity } from '../types';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// Place order
router.post('/', (req: AuthRequest, res: Response) => {
  try {
    const { symbol, side, type, quantity, price, stopPrice, targetPrice, stopLoss, validity } = req.body;

    if (!symbol || !side || !type || !quantity || !validity) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const order = orderService.placeOrder({
      userId: req.userId!,
      symbol,
      side: side as OrderSide,
      type: type as OrderType,
      quantity: parseFloat(quantity),
      price: price ? parseFloat(price) : undefined,
      stopPrice: stopPrice ? parseFloat(stopPrice) : undefined,
      targetPrice: targetPrice ? parseFloat(targetPrice) : undefined,
      stopLoss: stopLoss ? parseFloat(stopLoss) : undefined,
      validity: validity as OrderValidity,
    });

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to place order' });
  }
});

// Get user orders
router.get('/', (req: AuthRequest, res: Response) => {
  try {
    const orders = orderService.getUserOrders(req.userId!);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get specific order
router.get('/:orderId', (req: AuthRequest, res: Response) => {
  try {
    const order = orderService.getOrder(req.params.orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    if (order.userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Cancel order
router.delete('/:orderId', (req: AuthRequest, res: Response) => {
  try {
    const success = orderService.cancelOrder(req.params.orderId, req.userId!);
    if (!success) {
      return res.status(400).json({ error: 'Cannot cancel order' });
    }
    res.json({ success: true, message: 'Order cancelled' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to cancel order' });
  }
});

// Get user positions
router.get('/positions/all', (req: AuthRequest, res: Response) => {
  try {
    const positions = orderService.getUserPositions(req.userId!);
    res.json(positions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch positions' });
  }
});

// Get user trades
router.get('/trades/all', (req: AuthRequest, res: Response) => {
  try {
    const trades = orderService.getUserTrades(req.userId!);
    res.json(trades);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trades' });
  }
});

export default router;
