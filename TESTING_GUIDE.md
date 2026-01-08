# ✅ Integration Test & Verification Guide

## Current Status: Backend Running Successfully! 🎉

The backend API server is now running on:
- **HTTP API:** http://localhost:5000
- **WebSocket:** ws://localhost:5000/ws
- **Admin User:** admin@sentinel.com (password: admin123)

## Testing the Integration

### Step 1: Verify Backend is Running ✅

Backend is confirmed running. You should see:
```
Admin user initialized: admin@sentinel.com
WebSocket server initialized
🚀 Server running on port 5000
📡 WebSocket server running on ws://localhost:5000/ws
```

### Step 2: Test Backend API Endpoints

#### Test Health Endpoint
```powershell
curl http://localhost:5000/api/health
```
Expected response:
```json
{"status":"OK","timestamp":1234567890}
```

#### Test Market Symbols
```powershell
curl http://localhost:5000/api/market/symbols
```
Expected: Array of trading symbols (RELIANCE, TCS, INFY, etc.)

#### Test Admin Login
```powershell
curl -X POST http://localhost:5000/api/auth/admin/login `
  -H "Content-Type: application/json" `
  -d '{"email":"admin@sentinel.com","password":"admin123"}'
```
Expected: JSON with user object and JWT token

### Step 3: Start User Frontend

Open a new PowerShell terminal:
```powershell
cd "c:\Users\Mahek\OneDrive\Desktop\FYP\frontend-user\ktrade-studio-pro"
npm run dev
```

The user frontend will start on: **http://localhost:8080**

### Step 4: Test User Registration & Login

1. **Open browser:** http://localhost:8080
2. **Register new user:**
   - Click "Register" or "Sign Up"
   - Enter email, password, and name
   - Submit form
3. **Verify registration:**
   - Should redirect to dashboard
   - Check browser console for API calls
   - Should see JWT token stored in localStorage

### Step 5: Test User Trading Features

1. **View Market Data:**
   - Navigate to trading page
   - Verify symbols load from backend
   - Check real-time price updates via WebSocket

2. **Place an Order:**
   - Select a symbol (e.g., RELIANCE)
   - Choose order type (Market/Limit)
   - Enter quantity
   - Submit order
   - Verify order appears in orders list

3. **Check WebSocket Connection:**
   - Open browser Developer Tools (F12)
   - Go to Network tab → WS filter
   - Should see active WebSocket connection to ws://localhost:5000/ws
   - Should see real-time tick messages

### Step 6: Start Admin Console

Open another PowerShell terminal:
```powershell
cd "c:\Users\Mahek\OneDrive\Desktop\FYP\frontend-admin\sentinel-console"
npm run dev
```

The admin console will start on: **http://localhost:3000**

### Step 7: Test Admin Features

1. **Admin Login:**
   - Go to http://localhost:3000
   - Login with:
     - Email: admin@sentinel.com
     - Password: admin123

2. **View All Orders:**
   - Navigate to Orders page
   - Should see all orders from all users
   - Verify orders placed in Step 5 appear here

3. **View Statistics:**
   - Check dashboard/stats page
   - Should see:
     - Total orders count
     - Total trades count
     - Active orders
     - Total volume

4. **Monitor Real-time:**
   - Keep admin console open
   - Place orders from user frontend
   - Watch admin console update in real-time

## Common Testing Scenarios

### Scenario 1: Complete Order Flow
1. User registers/logs in
2. User places market order for RELIANCE
3. Order appears in user's orders list
4. Order executes (status changes to FILLED)
5. Position appears in user's portfolio
6. Trade appears in trade history
7. Admin sees order and trade
8. Admin sees updated statistics

### Scenario 2: WebSocket Real-time Updates
1. Open user frontend in browser A
2. Open admin console in browser B
3. Place order in browser A
4. Verify admin console in browser B updates immediately
5. Check market data updates in real-time in both

### Scenario 3: Multiple Users
1. Register User A
2. Register User B
3. User A places buy orders
4. User B places sell orders
5. Admin views all orders from both users
6. Verify order segregation per user

## Verification Checklist

### Backend ✅
- [x] Server starts without errors
- [x] Admin user initialized
- [x] WebSocket server running
- [ ] Health endpoint responds
- [ ] Market data endpoints work
- [ ] Authentication works
- [ ] Order placement works
- [ ] Admin endpoints require auth

### User Frontend
- [ ] Starts without errors
- [ ] Connects to backend API
- [ ] User registration works
- [ ] User login works
- [ ] Market data displays
- [ ] WebSocket connects
- [ ] Real-time updates work
- [ ] Order placement works
- [ ] Orders display correctly
- [ ] Positions track correctly

### Admin Frontend
- [ ] Starts without errors
- [ ] Connects to backend API
- [ ] Admin login works
- [ ] All orders display
- [ ] All trades display
- [ ] Statistics load correctly
- [ ] Real-time updates work
- [ ] Order book displays

## Troubleshooting

### Backend Issues

**Port 5000 already in use:**
```powershell
# Find process using port 5000
Get-NetTCPConnection -LocalPort 5000

# Kill the process (replace PID)
Stop-Process -Id <PID> -Force
```

**Dependencies missing:**
```powershell
cd backend-api
npm install
```

**TypeScript errors:**
```powershell
cd backend-api
npm run build
```

### Frontend Issues

**Frontend can't connect to backend:**
1. Verify backend is running
2. Check `.env` file has correct URLs
3. Check browser console for CORS errors
4. Verify port numbers match

**WebSocket won't connect:**
1. Check WS_URL in `.env`
2. Verify backend WebSocket server running
3. Check browser console for errors
4. Try connecting with WebSocket test tool

**Dependencies issues:**
```powershell
# User frontend
cd frontend-user/ktrade-studio-pro
npm install

# Admin frontend
cd frontend-admin/sentinel-console
npm install
```

## Performance Testing

### Load Test Orders
Create multiple users and place many orders to test:
- Order processing speed
- WebSocket message throughput
- API response times
- Memory usage

### Monitor Backend
Watch for:
- Memory leaks
- CPU usage
- WebSocket connections count
- Response times

## Next Steps After Verification

1. **Database Integration:**
   - Set up PostgreSQL/MongoDB
   - Create schemas/models
   - Migrate from in-memory storage
   - Test data persistence

2. **Security Enhancements:**
   - Implement rate limiting
   - Add request validation
   - Set up HTTPS
   - Secure WebSocket (WSS)
   - Add API key authentication

3. **C++ Matching Engine Integration:**
   - Create HTTP/WebSocket bridge
   - Connect to Node.js backend
   - Route orders to C++ engine
   - Handle responses

4. **Production Deployment:**
   - Set up CI/CD pipeline
   - Configure production environment
   - Deploy to cloud (AWS/Azure/GCP)
   - Set up monitoring and logging

## Success Criteria

Integration is successful when:
- ✅ Backend runs without errors
- ✅ User frontend connects to backend
- ✅ Admin frontend connects to backend
- ✅ Users can register and login
- ✅ Orders can be placed and executed
- ✅ WebSocket updates work in real-time
- ✅ Admin can monitor all activity
- ✅ No console errors in any component

---

**Current Status:** Backend Running ✅  
**Next Step:** Start and test user frontend  
**Last Updated:** 2026-01-08
