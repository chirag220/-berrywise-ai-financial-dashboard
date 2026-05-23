# Getting Started with Berrywise

## System Requirements

- **Node.js**: 18.0.0 or higher
- **npm**: 8.0.0 or higher (or yarn 3.0.0+)
- **Git**: Latest version
- **OS**: Windows, macOS, or Linux

## Installation Steps

### 1. Clone/Navigate to Repository
```bash
cd berrywise-ai-project
```

### 2. Install Dependencies
```bash
npm install
```

This command will:
- Install root dependencies (concurrently)
- Install frontend dependencies (React, Tailwind, Recharts, etc.)
- Install backend dependencies (Express, Socket.io, etc.)

### 3. Environment Setup

**Frontend** - `frontend/.env`:
```
VITE_API_URL=http://localhost:3001/api
```

**Backend** - `backend/.env`:
```
PORT=3001
NODE_ENV=development
```

### 4. Start Development Servers

**Option A: Run both together**
```bash
npm run dev
```

**Option B: Run separately**
```bash
# Terminal 1 - Frontend
npm run frontend:dev

# Terminal 2 - Backend
npm run backend:dev
```

### 5. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001/api
- **AI Assistant**: Click the chat button in bottom-right corner

## Project Structure

```
berrywise-ai-project/
│
├─ frontend/                 # React application (Port 5173)
│  ├─ src/
│  │  ├─ components/        # React components
│  │  │  ├─ widgets/       # 10+ dashboard widgets
│  │  │  ├─ Sidebar.tsx
│  │  │  ├─ Header.tsx
│  │  │  ├─ AIAssistant.tsx
│  │  │  └─ DashboardGrid.tsx
│  │  ├─ utils/
│  │  │  └─ mockData.ts    # Mock data generation
│  │  ├─ App.tsx           # Main app component
│  │  └─ index.css         # Global styles
│  ├─ index.html
│  ├─ package.json
│  ├─ tsconfig.json
│  ├─ vite.config.ts
│  └─ tailwind.config.js
│
├─ backend/                  # Express API (Port 3001)
│  ├─ src/
│  │  ├─ routes/           # 6 API route files
│  │  │  ├─ market.ts
│  │  │  ├─ portfolio.ts
│  │  │  ├─ analytics.ts
│  │  │  ├─ apiMonitor.ts
│  │  │  ├─ deployment.ts
│  │  │  └─ ai.ts
│  │  ├─ controllers/      # Route handlers
│  │  ├─ services/         # Business logic
│  │  └─ server.ts         # Main Express server
│  ├─ package.json
│  ├─ tsconfig.json
│  └─ .env
│
├─ .github/
│  └─ copilot-instructions.md
│
├─ package.json             # Root package
├─ README.md               # Full documentation
├─ .gitignore
└─ .prettierrc
```

## Key Features by Category

### 📊 Financial Dashboard
- Real-time stock market data
- Portfolio allocation visualization
- Performance analytics
- Market heatmap
- Financial metrics cards

### 🤖 AI & Automation
- Floating AI chat assistant
- AI workflow automation
- Intelligent recommendations
- Real-time insights

### 🔧 Developer Tools
- API monitoring dashboard
- Deployment tracking
- Developer productivity metrics
- Build performance tracking

### 💻 Technical Features
- WebSocket real-time updates
- Responsive design
- Dark premium UI theme
- Interactive charts
- Rate limiting
- CORS enabled

## Available Scripts

### Frontend
```bash
npm run frontend:dev      # Start dev server (Vite)
npm run frontend:build    # Build for production
npm run frontend:preview  # Preview production build
npm run lint             # Run ESLint
```

### Backend
```bash
npm run backend:dev      # Start with auto-reload (tsx watch)
npm run backend:build    # Build TypeScript
npm run start           # Run production server
npm run lint            # Run ESLint
```

### Root
```bash
npm install             # Install all dependencies
npm run dev            # Run frontend + backend
npm run build          # Build both projects
```

## API Endpoints Reference

### Market Data
```
GET  /api/market/data
GET  /api/market/historical/:symbol
GET  /api/market/sectors
```

### Portfolio
```
GET  /api/portfolio/overview
GET  /api/portfolio/allocation
GET  /api/portfolio/performance
```

### Analytics
```
GET  /api/analytics/summary
GET  /api/analytics/returns
GET  /api/analytics/risk
```

### API Monitor
```
GET  /api/monitor/endpoints
GET  /api/monitor/responses
GET  /api/monitor/metrics
```

### Deployment
```
GET  /api/deployment/history
GET  /api/deployment/stats
POST /api/deployment/trigger
```

### AI
```
GET  /api/ai/workflows
GET  /api/ai/insights
POST /api/ai/chat
```

## Troubleshooting

### Installation Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf frontend/node_modules backend/node_modules node_modules
npm install
```

### Port Already in Use
```bash
# Kill processes on ports 3001 and 5173
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3001 | xargs kill -9
```

### Build Issues
```bash
# Rebuild TypeScript
npm run backend:build
npm run frontend:build
```

## Development Workflow

1. **Start dev servers** (`npm run dev`)
2. **Make changes** to components or API routes
3. **Hot reload** happens automatically
4. **Test in browser** at localhost:5173
5. **Check console** for any errors
6. **Commit changes** to git

## Performance Tips

- Use React DevTools profiler
- Monitor Network tab in browser DevTools
- Use Chrome DevTools for performance analysis
- Check backend logs for API performance

## Security Notes

- Never commit `.env` files
- Use HTTPS in production
- Validate all user inputs
- Use rate limiting on API endpoints
- Keep dependencies updated

## Next Steps

1. Explore the dashboard UI
2. Try the AI chat assistant
3. Check the API endpoints
4. Read the API documentation
5. Customize colors in tailwind.config.js
6. Add your own data sources

## Support & Resources

- Check README.md for detailed documentation
- Review component code for examples
- Check copilot-instructions.md for guidelines
- Open issues for bugs or feature requests

---

**Happy coding! 🚀**
