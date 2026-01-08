# Trading Platform - Complete Integration

A comprehensive trading platform with a backend API, user frontend, and admin console.

## 🏗️ Project Structure

```
FYP/
├── backend-api/              # Node.js/Express backend API server
│   ├── src/
│   │   ├── server.ts         # Main server entry
│   │   ├── routes/           # API routes
│   │   │   ├── auth.ts       # Authentication routes
│   │   │   ├── market.ts     # Market data routes
│   │   │   ├── orders.ts     # Order management routes
│   │   │   └── admin.ts      # Admin routes
│   │   ├── services/         # Business logic
│   │   │   ├── marketData.ts # Market data service
│   │   │   ├── orderService.ts # Order processing
│   │   │   └── websocket.ts  # WebSocket service
│   │   ├── middleware/       # Express middleware
│   │   │   └── auth.ts       # JWT authentication
│   │   └── types/            # TypeScript types
│   ├── package.json
│   ├── tsconfig.json
│   └── .env                  # Environment variables
│
├── frontend-user/            # User trading interface
│   └── ktrade-studio-pro/
│       ├── src/
│       │   ├── services/     # API integration
│       │   │   ├── auth.ts   # User authentication
│       │   │   ├── marketData.ts # Market data
│       │   │   ├── orderService.ts # Order management
│       │   │   └── websocket.ts # Real-time updates
│       │   ├── config/
│       │   │   └── api.ts    # API configuration
│       │   └── ...
│       └── .env              # Environment variables
│
├── frontend-admin/           # Admin dashboard
│   └── sentinel-console/
│       ├── src/
│       │   ├── services/     # Admin API integration
│       │   │   ├── adminAuth.ts # Admin authentication
│       │   │   ├── adminData.ts # Admin data service
│       │   │   └── adminWebSocket.ts # Real-time updates
│       │   ├── config/
│       │   │   └── api.ts    # API configuration
│       │   └── ...
│       └── .env              # Environment variables
│
└── Matching-Engine-Backend-v01/ # C++ matching engine (standalone)
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or bun
- Git

### Backend API Setup

1. **Navigate to backend directory:**
   ```powershell
   cd backend-api
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Configure environment variables:**
   Edit `.env` file with your settings:
   ```env
   PORT=5000
   JWT_SECRET=your-secret-key-change-this-in-production
   NODE_ENV=development
   ADMIN_USERNAME=admin@sentinel.com
   ADMIN_PASSWORD=admin123
   CORS_ORIGIN=http://localhost:8080,http://localhost:3000
   ```

4. **Start the server:**
   ```powershell
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm run build
   npm start
   ```

   The server will start on `http://localhost:5000`

### Frontend User Setup

1. **Navigate to user frontend directory:**
   ```powershell
   cd frontend-user/ktrade-studio-pro
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   # or
   bun install
   ```

3. **Configure environment variables:**
   Verify `.env` file contains:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_WS_URL=ws://localhost:5000/ws
   ```

4. **Start the development server:**
   ```powershell
   npm run dev
   # or
   bun run dev
   ```

   The user interface will be available at `http://localhost:8080`

### Frontend Admin Setup

1. **Navigate to admin frontend directory:**
   ```powershell
   cd frontend-admin/sentinel-console
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   # or
   bun install
   ```

3. **Configure environment variables:**
   Verify `.env` file contains:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_WS_URL=ws://localhost:5000/ws
   ```

4. **Start the development server:**
   ```powershell
   npm run dev
   # or
   bun run dev
   ```

   The admin console will be available at `http://localhost:3000`

## 🔑 Default Credentials

### Admin Login
- **Email:** admin@sentinel.com
- **Password:** admin123

### User Registration
Users can register through the user interface with any valid email and password.

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/admin/login` - Admin login
- `GET /api/auth/verify` - Verify token

### Market Data
- `GET /api/market/symbols` - Get all trading symbols
- `GET /api/market/symbols/:symbol` - Get specific symbol
- `GET /api/market/search?q=query` - Search symbols
- `GET /api/market/history/:symbol` - Get historical data
- `GET /api/market/depth/:symbol` - Get market depth

### Orders (Authenticated)
- `POST /api/orders` - Place new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:orderId` - Get specific order
- `DELETE /api/orders/:orderId` - Cancel order
- `GET /api/orders/positions/all` - Get user positions
- `GET /api/orders/trades/all` - Get user trades

### Admin (Admin Only)
- `GET /api/admin/orders` - Get all orders
- `GET /api/admin/trades` - Get all trades
- `GET /api/admin/stats` - Get market statistics
- `GET /api/admin/orderbook/:symbol` - Get order book summary
- `GET /api/admin/activity/:symbol` - Get trading activity
- `GET /api/admin/health` - Get system health

## 🌐 WebSocket Events

### Client → Server
```json
{
  "type": "subscribe",
  "channel": "tick:RELIANCE" | "market" | "orders"
}

{
  "type": "unsubscribe",
  "channel": "tick:RELIANCE"
}

{
  "type": "auth",
  "userId": "user-id"
}

{
  "type": "ping"
}
```

### Server → Client
```json
{
  "type": "connected",
  "timestamp": 1234567890
}

{
  "type": "tick",
  "data": {
    "symbol": "RELIANCE",
    "price": 2484.50,
    "volume": 10000,
    "timestamp": 1234567890
  }
}

{
  "type": "market_update",
  "data": [...symbols],
  "timestamp": 1234567890
}

{
  "type": "order_update",
  "data": {...order}
}

{
  "type": "pong",
  "timestamp": 1234567890
}
```

## 🔧 Development

### Backend Development
```powershell
cd backend-api
npm run dev
```

### Frontend User Development
```powershell
cd frontend-user/ktrade-studio-pro
npm run dev
```

### Frontend Admin Development
```powershell
cd frontend-admin/sentinel-console
npm run dev
```

## 📦 Building for Production

### Backend
```powershell
cd backend-api
npm run build
npm start
```

### Frontend User
```powershell
cd frontend-user/ktrade-studio-pro
npm run build
```

### Frontend Admin
```powershell
cd frontend-admin/sentinel-console
npm run build
```

## 🧪 Testing the Integration

1. **Start all three services:**
   - Backend API on port 5000
   - User frontend on port 8080
   - Admin console on port 3000

2. **Register a new user:**
   - Go to `http://localhost:8080`
   - Register with email and password
   - Login with your credentials

3. **Place orders:**
   - Select a symbol (e.g., RELIANCE)
   - Place buy/sell orders
   - Monitor order status in real-time

4. **Admin monitoring:**
   - Go to `http://localhost:3000`
   - Login with admin credentials
   - View all orders, trades, and market statistics
   - Monitor real-time trading activity

## 📊 Features

### User Features
- ✅ User registration and authentication
- ✅ Real-time market data
- ✅ Market depth visualization
- ✅ Historical charts
- ✅ Order placement (Market, Limit, Stop, Stop-Limit)
- ✅ Portfolio management
- ✅ Real-time position tracking
- ✅ Trade history
- ✅ WebSocket real-time updates

### Admin Features
- ✅ Admin authentication
- ✅ View all orders across users
- ✅ View all trades
- ✅ Market statistics dashboard
- ✅ Order book monitoring
- ✅ Trading activity by symbol
- ✅ System health monitoring
- ✅ Real-time updates

## 🛠️ Technology Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **WebSocket:** ws
- **Authentication:** JWT
- **Language:** TypeScript

### Frontend User
- **Framework:** React + Vite
- **State Management:** Redux Toolkit
- **UI Library:** shadcn/ui + Tailwind CSS
- **Charts:** Lightweight Charts
- **Language:** TypeScript

### Frontend Admin
- **Framework:** React + Vite
- **UI Library:** shadcn/ui + Tailwind CSS
- **Language:** TypeScript

## 🔐 Security Notes

- Change `JWT_SECRET` in production
- Use HTTPS in production
- Implement rate limiting
- Add input validation
- Use secure WebSocket (wss://)
- Store passwords securely
- Implement CSRF protection

## 🐛 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify all dependencies are installed
- Check `.env` file configuration

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check CORS settings
- Verify API URL in `.env` file

### WebSocket connection fails
- Check WebSocket URL in `.env`
- Ensure no firewall blocking
- Verify backend WebSocket server is running

## 📝 Next Steps

1. **Database Integration:** Replace in-memory storage with a database (PostgreSQL, MongoDB)
2. **Security Enhancements:** Add rate limiting, HTTPS, more robust authentication
3. **C++ Matching Engine Integration:** Connect the C++ matching engine to the Node.js backend
4. **Production Deployment:** Deploy to cloud services (AWS, Azure, etc.)
5. **Testing:** Add unit tests, integration tests, and e2e tests
6. **Monitoring:** Add logging, monitoring, and alerting

## 📄 License

MIT License

## 👥 Support

For issues or questions, please create an issue in the repository.
