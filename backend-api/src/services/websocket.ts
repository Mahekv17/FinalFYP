import { WebSocketServer, WebSocket } from 'ws';
import { marketDataService } from './marketData';

interface WSClient {
  ws: WebSocket;
  subscriptions: Set<string>;
  userId?: string;
}

const clients: Map<WebSocket, WSClient> = new Map();

export const initWebSocket = (wss: WebSocketServer) => {
  console.log('WebSocket server initialized');

  wss.on('connection', (ws: WebSocket) => {
    console.log('New WebSocket connection');

    const client: WSClient = {
      ws,
      subscriptions: new Set(),
    };
    clients.set(ws, client);

    ws.on('message', (message: string) => {
      try {
        const data = JSON.parse(message.toString());
        handleMessage(client, data);
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    });

    ws.on('close', () => {
      console.log('WebSocket connection closed');
      clients.delete(ws);
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });

    // Send connection confirmation
    ws.send(JSON.stringify({ type: 'connected', timestamp: Date.now() }));
  });

  // Start broadcasting market updates
  startMarketBroadcast();
};

const handleMessage = (client: WSClient, data: any) => {
  switch (data.type) {
    case 'subscribe':
      if (data.channel) {
        client.subscriptions.add(data.channel);
        console.log(`Client subscribed to ${data.channel}`);
      }
      break;

    case 'unsubscribe':
      if (data.channel) {
        client.subscriptions.delete(data.channel);
        console.log(`Client unsubscribed from ${data.channel}`);
      }
      break;

    case 'auth':
      client.userId = data.userId;
      break;

    case 'ping':
      client.ws.send(JSON.stringify({ type: 'pong', timestamp: Date.now() }));
      break;
  }
};

const startMarketBroadcast = () => {
  // Subscribe to market data service
  marketDataService.subscribe((tick) => {
    const message = JSON.stringify({
      type: 'tick',
      data: tick,
    });

    clients.forEach((client) => {
      if (client.ws.readyState === WebSocket.OPEN) {
        // Send to clients subscribed to this symbol or all ticks
        if (client.subscriptions.has(`tick:${tick.symbol}`) || client.subscriptions.has('tick:all')) {
          client.ws.send(message);
        }
      }
    });
  });

  // Broadcast general market updates every 2 seconds
  setInterval(() => {
    const symbols = marketDataService.getSymbols();
    const message = JSON.stringify({
      type: 'market_update',
      data: symbols,
      timestamp: Date.now(),
    });

    clients.forEach((client) => {
      if (client.ws.readyState === WebSocket.OPEN && client.subscriptions.has('market')) {
        client.ws.send(message);
      }
    });
  }, 2000);
};

export const broadcastToUser = (userId: string, message: any) => {
  const messageStr = JSON.stringify(message);
  clients.forEach((client) => {
    if (client.userId === userId && client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(messageStr);
    }
  });
};
