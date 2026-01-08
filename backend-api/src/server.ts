import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import http from 'http';
import { WebSocketServer } from 'ws';
import authRoutes from './routes/auth';
import marketRoutes from './routes/market';
import orderRoutes from './routes/orders';
import adminRoutes from './routes/admin';
import { initWebSocket } from './services/websocket';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
const allowedOrigins = [
  'http://localhost:8080',
  'http://localhost:8081',
  'http://localhost:8082',
  'http://localhost:8083',
  'http://localhost:8084',
  'http://localhost:8085',
  'http://localhost:8086',
  'http://localhost:8087',
  'http://localhost:3000',
  'http://localhost:5173'
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, Postman)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: Date.now() });
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

let port = Number(process.env.PORT) || 5000;

// Create HTTP server
const server = http.createServer(app);

// Initialize WebSocket
const wss = new WebSocketServer({ server, path: '/ws' });
initWebSocket(wss);

function start(p: number) {
  server.listen(p, () => {
    console.log(`🚀 Server running on port ${p}`);
    console.log(`📡 WebSocket server running on ws://localhost:${p}/ws`);
  });
}

server.on('error', (err: any) => {
  if (err && err.code === 'EADDRINUSE') {
    const next = (port || 5000) + 1;
    console.warn(`Port ${port} in use. Trying ${next}...`);
    port = next;
    setTimeout(() => start(port), 500);
  } else {
    console.error('Server error:', err);
    process.exit(1);
  }
});

start(port);

export default app;
