import { Order, OrderType, OrderSide, OrderStatus, OrderValidity, Position, Trade } from '../types';
import { marketDataService } from './marketData';
import { v4 as uuidv4 } from 'uuid';
import { broadcastToUser } from './websocket';

class OrderService {
  private orders: Map<string, Order> = new Map();
  private positions: Map<string, Map<string, Position>> = new Map(); // userId -> symbol -> position
  private trades: Trade[] = [];
  private orderIdCounter = 1;

  placeOrder(params: {
    userId: string;
    symbol: string;
    side: OrderSide;
    type: OrderType;
    quantity: number;
    price?: number;
    stopPrice?: number;
    targetPrice?: number;
    stopLoss?: number;
    validity: OrderValidity;
  }): Order {
    const orderId = `ORD${Date.now()}${this.orderIdCounter++}`;
    const fees = this.calculateFees(params.quantity, params.price || 0);

    const order: Order = {
      id: orderId,
      userId: params.userId,
      symbol: params.symbol,
      side: params.side,
      type: params.type,
      quantity: params.quantity,
      price: params.price,
      stopPrice: params.stopPrice,
      targetPrice: params.targetPrice,
      stopLoss: params.stopLoss,
      status: params.type === 'MARKET' ? 'PENDING' : 'OPEN',
      validity: params.validity,
      filledQuantity: 0,
      fees,
      timestamp: Date.now(),
    };

    this.orders.set(orderId, order);

    // Notify user about new/pending order
    try {
      broadcastToUser(params.userId, {
        type: 'order_update',
        data: { order },
      });
    } catch (e) {
      // best-effort notification
    }

    // Simulate order execution for market orders
    if (params.type === 'MARKET') {
      setTimeout(() => this.executeMarketOrder(orderId), Math.random() * 1000 + 500);
    }

    return order;
  }

  private calculateFees(quantity: number, price: number): number {
    return quantity * price * 0.0005; // 0.05% fees
  }

  private executeMarketOrder(orderId: string) {
    const order = this.orders.get(orderId);
    if (!order || order.status !== 'PENDING') return;

    const symbol = marketDataService.getSymbol(order.symbol);
    if (!symbol) return;

    // Simulate slippage
    const slippage = symbol.tick * (Math.random() * 3);
    const executionPrice = order.side === 'BUY'
      ? symbol.price + slippage
      : symbol.price - slippage;

    order.status = 'FILLED';
    order.filledQuantity = order.quantity;
    order.averagePrice = executionPrice;
    order.fillTimestamp = Date.now();

    this.orders.set(orderId, order);

    // Update position
    this.updatePosition(order);

    // Create trade
    const trade: Trade = {
      id: uuidv4(),
      orderId: order.id,
      userId: order.userId,
      symbol: order.symbol,
      side: order.side,
      quantity: order.quantity,
      price: executionPrice,
      fees: order.fees,
      netPnl: 0,
      total: order.quantity * executionPrice,
      timestamp: Date.now(),
    };
    this.trades.push(trade);

    // Notify user about fill/trade
    try {
      broadcastToUser(order.userId, {
        type: 'order_update',
        data: { order, trade },
      });
    } catch (e) {
      // best-effort notification
    }
  }

  private updatePosition(order: Order) {
    if (order.status !== 'FILLED' || !order.averagePrice) return;

    if (!this.positions.has(order.userId)) {
      this.positions.set(order.userId, new Map());
    }

    const userPositions = this.positions.get(order.userId)!;
    const existingPosition = userPositions.get(order.symbol);
    const currentPrice = marketDataService.getSymbol(order.symbol)?.price || order.averagePrice;

    if (!existingPosition) {
      if (order.side === 'BUY') {
        userPositions.set(order.symbol, {
          symbol: order.symbol,
          quantity: order.quantity,
          averagePrice: order.averagePrice,
          currentPrice,
          pnl: (currentPrice - order.averagePrice) * order.quantity,
          pnlPercent: ((currentPrice - order.averagePrice) / order.averagePrice) * 100,
        });
      }
    } else {
      if (order.side === 'BUY') {
        const totalCost = existingPosition.averagePrice * existingPosition.quantity + order.averagePrice * order.quantity;
        const totalQuantity = existingPosition.quantity + order.quantity;
        existingPosition.averagePrice = totalCost / totalQuantity;
        existingPosition.quantity = totalQuantity;
      } else {
        existingPosition.quantity -= order.quantity;
        if (existingPosition.quantity <= 0) {
          userPositions.delete(order.symbol);
        }
      }

      if (existingPosition.quantity > 0) {
        existingPosition.currentPrice = currentPrice;
        existingPosition.pnl = (currentPrice - existingPosition.averagePrice) * existingPosition.quantity;
        existingPosition.pnlPercent = ((currentPrice - existingPosition.averagePrice) / existingPosition.averagePrice) * 100;
      }
    }
  }

  cancelOrder(orderId: string, userId: string): boolean {
    const order = this.orders.get(orderId);
    if (!order || order.userId !== userId) return false;

    if (order.status === 'OPEN' || order.status === 'PENDING') {
      order.status = 'CANCELLED';
      this.orders.set(orderId, order);
      return true;
    }

    return false;
  }

  getUserOrders(userId: string): Order[] {
    return Array.from(this.orders.values()).filter(o => o.userId === userId);
  }

  getOrder(orderId: string): Order | undefined {
    return this.orders.get(orderId);
  }

  getUserPositions(userId: string): Position[] {
    const userPositions = this.positions.get(userId);
    if (!userPositions) return [];
    return Array.from(userPositions.values());
  }

  getUserTrades(userId: string): Trade[] {
    const userOrderIds = Array.from(this.orders.values())
      .filter(o => o.userId === userId)
      .map(o => o.id);
    return this.trades.filter(t => userOrderIds.includes(t.orderId));
  }

  getAllOrders(): Order[] {
    return Array.from(this.orders.values());
  }

  getAllTrades(): Trade[] {
    return this.trades;
  }

  checkLimitOrders() {
    this.orders.forEach(order => {
      if (order.status === 'OPEN' && (order.type === 'LIMIT' || order.type === 'STOP' || order.type === 'STOP_LIMIT')) {
        const symbol = marketDataService.getSymbol(order.symbol);
        if (!symbol) return;

        let shouldExecute = false;

        if (order.type === 'LIMIT' && order.price) {
          if (order.side === 'BUY' && symbol.price <= order.price) {
            shouldExecute = true;
          } else if (order.side === 'SELL' && symbol.price >= order.price) {
            shouldExecute = true;
          }
        }

        if (shouldExecute) {
          order.status = 'PENDING';
          this.orders.set(order.id, order);
          setTimeout(() => this.executeMarketOrder(order.id), 100);
        }
      }
    });
  }
}

export const orderService = new OrderService();
