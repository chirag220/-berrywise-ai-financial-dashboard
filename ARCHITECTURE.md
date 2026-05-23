# Berrywise Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT BROWSER                           │
│                    (React 18 + TypeScript)                       │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                    React Components                       │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │  App Component                                       │ │   │
│  │  │  ├─ Sidebar (Navigation)                           │ │   │
│  │  │  ├─ Header (Top Navigation)                        │ │   │
│  │  │  ├─ DashboardGrid (Main Content)                  │ │   │
│  │  │  │  ├─ Widget 1: Portfolio Overview              │ │   │
│  │  │  │  ├─ Widget 2: Stock Market                    │ │   │
│  │  │  │  ├─ Widget 3: Real-time Chart                │ │   │
│  │  │  │  ├─ Widget 4: API Monitor                     │ │   │
│  │  │  │  ├─ Widget 5: Deployment Tracker             │ │   │
│  │  │  │  ├─ Widget 6: Investment Analytics           │ │   │
│  │  │  │  ├─ Widget 7: AI Workflow                    │ │   │
│  │  │  │  ├─ Widget 8: Developer Metrics              │ │   │
│  │  │  │  ├─ Widget 9: Market Heatmap                 │ │   │
│  │  │  │  └─ Widget 10: Financial Metrics             │ │   │
│  │  │  └─ AIAssistant (Floating Chat)                  │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │            UI Libraries & Dependencies                    │   │
│  │  ├─ Recharts (Data Visualization)                        │   │
│  │  ├─ Lucide React (Icons)                                 │   │
│  │  ├─ Tailwind CSS (Styling)                               │   │
│  │  └─ Axios (HTTP Requests)                                │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
              │                              │
              │       HTTP Requests          │ WebSocket Events
              │       JSON Responses         │ Real-time Data
              ▼                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API GATEWAY / LOAD BALANCER                 │
└─────────────────────────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXPRESS.JS SERVER                             │
│                   (Node.js + TypeScript)                        │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │            Middleware Stack                              │   │
│  │  ├─ Helmet (Security Headers)                           │   │
│  │  ├─ CORS (Cross-Origin Requests)                        │   │
│  │  ├─ Rate Limiting (Request Throttling)                  │   │
│  │  └─ Express JSON Parser                                  │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │             API Route Handlers                            │   │
│  │  ├─ /market (Market Data Routes)                         │   │
│  │  ├─ /portfolio (Portfolio Routes)                        │   │
│  │  ├─ /analytics (Analytics Routes)                        │   │
│  │  ├─ /monitor (API Monitor Routes)                        │   │
│  │  ├─ /deployment (Deployment Routes)                      │   │
│  │  └─ /ai (AI Assistant Routes)                            │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │         Socket.IO Real-time Connection                   │   │
│  │  ├─ Price Updates                                        │   │
│  │  ├─ Deployment Status                                    │   │
│  │  └─ API Metrics                                          │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
              │                              │
              │   Market Data Source        │ External APIs
              │   (Mock Data)               │
              ▼                              ▼
┌──────────────────────────┐   ┌─────────────────────────────┐
│    Data Services         │   │  External Data Sources      │
│  (Future Integration)    │   │  (To be implemented)        │
│  - Real Market Data      │   │  - Alpha Vantage            │
│  - Historical Prices     │   │  - IEX Cloud                │
│  - Fundamentals          │   │  - Finnhub                  │
│  - News & Analysis       │   │  - Polygon.io               │
└──────────────────────────┘   └─────────────────────────────┘
```

## Data Flow

### 1. Initial Load
```
User Opens Browser
    ↓
React App Loads (localhost:5173)
    ↓
App.tsx initializes
    ↓
generateMockData() creates initial data
    ↓
Components render with mock data
    ↓
Dashboard displays
```

### 2. Real-time Updates
```
setInterval (5 seconds)
    ↓
generateMockData() updates data
    ↓
setState() triggers re-render
    ↓
Components update with new data
    ↓
Charts re-render with Recharts
```

### 3. API Request Flow
```
User Action (e.g., click button)
    ↓
Component Event Handler
    ↓
Axios HTTP Request
    ↓
Express Route Handler
    ↓
Data Processing / DB Query
    ↓
JSON Response
    ↓
Axios Response Handler
    ↓
setState() / Component Update
    ↓
Re-render with new data
```

### 4. WebSocket Real-time Flow
```
Client connects to Socket.IO
    ↓
Subscribe to market data
    ↓
Server emits price-update event
    ↓
Client receives update
    ↓
Component state updates
    ↓
Charts re-render
```

## Component Hierarchy

```
App
├── Sidebar
│   ├── Navigation Items
│   └── Bottom Menu
├── Header
│   ├── Search Bar
│   ├── Market Status
│   ├── Notifications
│   └── User Profile
├── DashboardGrid
│   ├── Hero Section
│   ├── FinancialMetrics (4 cards)
│   ├── Grid Container
│   │   ├── PortfolioOverview
│   │   ├── StockMarketWidget
│   │   ├── RealTimeChart
│   │   ├── MarketHeatmap
│   │   ├── InvestmentAnalytics
│   │   ├── APIMonitor
│   │   ├── DeploymentTracker
│   │   ├── DeveloperMetrics
│   │   └── AIWorkflow
│   └── Responsive Grid
└── AIAssistant
    ├── Floating Button
    ├── Chat Window
    ├── Messages Container
    └── Input Area
```

## Technology Layers

### Presentation Layer
- React Components
- Tailwind CSS Styling
- Recharts Visualizations
- Lucide React Icons
- Responsive Design

### State Management Layer
- React Hooks (useState, useEffect)
- Local Component State
- Context API (Future enhancement)

### API Communication Layer
- Axios HTTP Client
- Socket.IO WebSocket
- CORS Configuration
- Rate Limiting

### Server Layer
- Express.js Framework
- Route Handlers
- Middleware Stack
- Error Handling

### Data Layer
- Mock Data Generation
- Future: Real Database
- Future: External APIs
- Cache (Future)

## Security Architecture

```
┌─────────────────────────────────────────┐
│      Security Layers                     │
├─────────────────────────────────────────┤
│ 1. HTTPS / TLS Encryption (Production)  │
│ 2. CORS Validation                      │
│ 3. Rate Limiting (100 req/15min)        │
│ 4. Helmet Security Headers              │
│ 5. Input Validation                     │
│ 6. JWT Authentication (Future)          │
│ 7. SQL Injection Prevention (Future DB)  │
│ 8. XSS Protection (Built-in to React)   │
│ 9. CSRF Tokens (Future)                 │
│ 10. API Key Rotation (Future)           │
└─────────────────────────────────────────┘
```

## Deployment Architecture

### Development
```
Local Machine
├── Frontend (npm run frontend:dev → Vite on 5173)
└── Backend (npm run backend:dev → Express on 3001)
```

### Production
```
┌──────────────────────────────────────────┐
│         Production Environment            │
├──────────────────────────────────────────┤
│ ┌─────────────────────────────────────┐  │
│ │  CDN / Static Files                 │  │
│ │  (Frontend Build - Vercel/Netlify)  │  │
│ │  └─ index.html                      │  │
│ │  └─ /assets/* (JS, CSS, images)    │  │
│ └─────────────────────────────────────┘  │
│                    │                      │
│ ┌─────────────────────────────────────┐  │
│ │  API Server                         │  │
│ │  (Node.js - Railway/Heroku/Render)  │  │
│ │  ├─ Express Server (Port 3001)      │  │
│ │  ├─ Socket.IO Server                │  │
│ │  └─ SSL/TLS Termination             │  │
│ └─────────────────────────────────────┘  │
│                    │                      │
│ ┌─────────────────────────────────────┐  │
│ │  Database (Future)                  │  │
│ │  - PostgreSQL / MongoDB             │  │
│ │  - Redis Cache                      │  │
│ └─────────────────────────────────────┘  │
│                    │                      │
│ ┌─────────────────────────────────────┐  │
│ │  External Services                  │  │
│ │  - Market Data APIs                 │  │
│ │  - Authentication Service           │  │
│ │  - Email Service                    │  │
│ └─────────────────────────────────────┘  │
└──────────────────────────────────────────┘
```

## Scalability Considerations

### Frontend
- Code splitting with Vite
- Lazy loading components
- Image optimization
- Caching strategies
- CDN distribution

### Backend
- Horizontal scaling with load balancer
- Database connection pooling
- Caching layer (Redis)
- Rate limiting
- API versioning

### Database (Future)
- Database indexing
- Query optimization
- Sharding strategy
- Backup/Replication

## Performance Optimization

1. **Frontend**
   - Minimize bundle size
   - Lazy load charts
   - Optimize images
   - Code splitting

2. **Backend**
   - Response compression
   - Database query optimization
   - Caching strategies
   - Connection pooling

3. **Network**
   - HTTP/2
   - WebSocket for real-time
   - Content compression
   - CDN caching

## Monitoring & Analytics

```
Application Monitoring
├── Frontend Metrics
│   ├─ Page Load Time
│   ├─ Component Render Time
│   ├─ Error Tracking
│   └─ User Interactions
├── Backend Metrics
│   ├─ Request Latency
│   ├─ Error Rate
│   ├─ CPU Usage
│   ├─ Memory Usage
│   └─ Database Performance
└── User Analytics
    ├─ Active Users
    ├─ Feature Usage
    ├─ Conversion Funnels
    └─ User Sessions
```

---

**Architecture Documentation**
Last updated: May 2026
