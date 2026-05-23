# Debugging & Troubleshooting Guide

## Frontend Debugging

### Enable React DevTools
1. Install React DevTools browser extension
2. Open DevTools (F12)
3. Go to "Components" tab
4. Inspect component tree
5. View props and state

### Common Frontend Issues

#### Issue: Page not loading
**Solution:**
```bash
# Check Vite dev server is running
npm run frontend:dev

# Check http://localhost:5173 in browser
# Look for errors in DevTools Console (F12)
```

#### Issue: Changes not reflecting
**Solution:**
```bash
# Hard refresh browser
Ctrl + Shift + R (Windows)
Cmd + Shift + R (Mac)

# Or restart dev server
# Kill process and run npm run frontend:dev again
```

#### Issue: API calls failing
**Solution:**
```bash
# Check backend is running
# Visit http://localhost:3001/api/health

# Check CORS settings in backend
# Verify VITE_API_URL in frontend/.env

# Check Network tab in DevTools
# Look for CORS errors
```

#### Issue: Styles not applying
**Solution:**
```bash
# Check Tailwind config
# Verify class names are correct
# Clear browser cache (Ctrl+Shift+Delete)
# Check Console for warnings
```

### Browser DevTools Tips

**Console Tab:**
```javascript
// Check component state
// Watch for errors
// Test API calls manually
fetch('http://localhost:3001/api/health')
  .then(r => r.json())
  .then(d => console.log(d))
```

**Network Tab:**
- Check API requests
- Verify response status (200, 400, 500, etc.)
- Check response payload
- Monitor WebSocket connections

**Performance Tab:**
- Record page load
- Identify slow components
- Check frame rate
- Monitor memory usage

**React DevTools Tab:**
- Inspect component props
- Check component state
- Trace re-renders
- Profile component performance

## Backend Debugging

### Check Server Status
```bash
# Visit health endpoint
curl http://localhost:3001/api/health

# Should return:
# {"status":"OK","timestamp":"2024-05-19T..."}
```

### Enable Debug Logging
Edit `backend/src/server.ts`:
```typescript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

### Common Backend Issues

#### Issue: Server won't start
**Solution:**
```bash
# Check if port is in use
netstat -ano | findstr :3001

# Kill the process
taskkill /PID <PID> /F

# Try different port
PORT=3002 npm run backend:dev
```

#### Issue: Routes returning 404
**Solution:**
```bash
# Check route is registered in server.ts
# Verify route file exists
# Check route path matches

# Test with curl
curl http://localhost:3001/api/market/data
```

#### Issue: CORS errors
**Solution:**
```typescript
// Check CORS config in server.ts
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
```

#### Issue: Socket.IO not connecting
**Solution:**
```bash
# Check Socket.IO server is initialized
# Verify Socket.IO client connects

# In browser console:
// Check Network tab for WebSocket connections
// Should show "ws://localhost:3001/socket.io"
```

### Backend Terminal Output
```
✨ Berrywise API Server running on port 3001    # OK
📊 Market data streaming enabled                # OK
🤖 AI Assistant ready                           # OK

Client connected: socket_id                     # Client connected
POST /api/deployment/trigger                    # API request
GET /api/market/data 200                        # Successful response
```

## Common Error Messages

### Frontend Errors

**"Cannot find module"**
```
Solution: npm install
Install missing dependencies
```

**"Unexpected token <"**
```
Solution: Check file extension
Make sure JSX files have .tsx extension
```

**"'React' is not defined"**
```
Solution: Add import React from 'react'
Or use JSX pragma comment
```

**"Property does not exist"**
```
Solution: Check TypeScript types
Verify props interface
Use any type temporarily (then fix)
```

### Backend Errors

**"Port 3001 is already in use"**
```bash
# Kill process on port
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

**"Cannot find module 'express'"**
```bash
# Install dependencies
npm install
# Or reinstall
cd backend && npm install
```

**"SyntaxError: Unexpected token"**
```
Solution: Check TypeScript syntax
Verify all semicolons and brackets
Use tsc to check
```

## Network Debugging

### Inspect API Calls
1. Open DevTools → Network tab
2. Make API call
3. Click request
4. Check:
   - Method (GET, POST, etc.)
   - Status (200, 404, 500, etc.)
   - Headers
   - Response body

### Test API Manually
```bash
# Test market data
curl http://localhost:3001/api/market/data

# Test with headers
curl -H "Content-Type: application/json" \
  http://localhost:3001/api/portfolio/overview

# POST request
curl -X POST http://localhost:3001/api/deployment/trigger \
  -H "Content-Type: application/json" \
  -d '{"version":"2.5.0"}'
```

## Performance Debugging

### Frontend Performance
```javascript
// Measure render time
console.time('render');
// Your code
console.timeEnd('render');

// Check component updates
React DevTools → Highlight updates
```

### Backend Performance
```typescript
// Measure response time
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`${req.path}: ${Date.now() - start}ms`);
  });
  next();
});
```

## Memory Debugging

### Frontend Memory Leaks
1. Open DevTools → Memory tab
2. Take heap snapshot
3. Allocate/deallocate
4. Take another snapshot
5. Compare snapshots
6. Look for growing objects

### Backend Memory Leaks
```bash
# Monitor memory usage
node --inspect backend/dist/server.js

# Connect DevTools to 127.0.0.1:9229
# Take memory snapshots
```

## Real-time Debugging

### WebSocket Debugging
```javascript
// In browser console
// Access Socket.IO instance
io().on('price-update', data => {
  console.log('Price update:', data);
});
```

### Mock Data Debugging
```typescript
// In frontend mockData.ts
console.log('Generating mock data:', data);
// Check generated data in console
```

## Git Debugging

### Check what changed
```bash
git status
git diff
```

### Revert changes
```bash
git checkout .    # Revert all
git checkout file # Revert one file
```

## VS Code Debugging

### Debug Launch Config
Create `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Backend",
      "program": "${workspaceFolder}/backend/dist/server.js",
      "preLaunchTask": "build:backend"
    }
  ]
}
```

### Debug in VS Code
1. Set breakpoints (F9)
2. Press F5 to start
3. Step through code
4. Inspect variables
5. Use Debug Console

## Environment Debugging

### Check Environment Variables
```bash
# Frontend
echo %VITE_API_URL%  # Windows
echo $VITE_API_URL   # Mac/Linux

# Backend
echo %PORT%          # Windows
echo $PORT           # Mac/Linux
```

### Fix Environment Issues
```bash
# Make sure .env files exist
ls -la frontend/.env
ls -la backend/.env

# Restart servers after changing .env
```

## Dependency Debugging

### Check for conflicts
```bash
npm ls
npm ls react
```

### Update dependencies
```bash
npm update
npm update react
npm install
```

### Check outdated
```bash
npm outdated
```

## Testing

### Test API Endpoints
```javascript
// Create test file: backend/src/test.ts
import axios from 'axios';

(async () => {
  const response = await axios.get('http://localhost:3001/api/market/data');
  console.log(response.data);
})();
```

### Test Components
```typescript
// Check component renders without errors
// Verify props are correct
// Check for console errors
```

## Logging Best Practices

### Frontend Logging
```typescript
// Use console methods appropriately
console.log('Info');         // Info messages
console.warn('Warning');     // Warnings
console.error('Error');      // Errors
console.debug('Debug');      // Debug info
```

### Backend Logging
```typescript
// Create logging utility
const logger = {
  info: (msg) => console.log(`[INFO] ${msg}`),
  error: (msg) => console.error(`[ERROR] ${msg}`),
  warn: (msg) => console.warn(`[WARN] ${msg}`)
};
```

## Resources

- VS Code Debugging: https://code.visualstudio.com/docs/editor/debugging
- React DevTools: Chrome Web Store
- Network Debugging: DevTools Network Tab
- Node Debugging: node --inspect

## Getting Help

1. Check console for errors
2. Read error messages carefully
3. Search error online
4. Check documentation
5. Review similar code
6. Create minimal reproduction

---

**Debugging Guide**
Last updated: May 2026
