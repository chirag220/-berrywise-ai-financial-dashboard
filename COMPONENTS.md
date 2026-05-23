# Dashboard Components Guide

## Component Overview

The Berrywise dashboard is built with modular, reusable React components using TypeScript and Tailwind CSS.

## Main Components

### App.tsx
**Purpose**: Root application component
**Features**:
- Dashboard data management
- Real-time data updates (5-second interval)
- Navigation state management
- Sidebar and header integration

### Sidebar.tsx
**Purpose**: Navigation sidebar
**Features**:
- 6 main navigation items
- Active tab highlighting
- Settings and support links
- Responsive mobile menu
- Profile display

### Header.tsx
**Purpose**: Top navigation bar
**Features**:
- Search functionality
- Market status display
- Notifications bell
- Settings access
- User profile menu

### DashboardGrid.tsx
**Purpose**: Main content area layout
**Features**:
- Grid-based layout system
- Tab-based content switching
- Widget organization
- Responsive breakpoints

### AIAssistant.tsx
**Purpose**: Floating AI chat widget
**Features**:
- Toggle open/closed state
- Message history
- Real-time responses
- Floating action button
- Auto-hide scrolling

## Widget Components

### PortfolioOverview.tsx
**Data**: Holdings, allocation, gains/losses
**Visualization**: Pie chart with holdings list
**Features**:
- Total portfolio value
- Gain/loss display
- Asset distribution
- Individual stock details

### StockMarketWidget.tsx
**Data**: Stock symbols, prices, changes
**Visualization**: List view with price trends
**Features**:
- Top market movers
- Price ranges
- Percentage changes
- Color-coded gains/losses

### RealTimeChart.tsx
**Data**: Historical price data
**Visualization**: Area chart with multiple datasets
**Features**:
- Time-based filtering (1D, 1W, 1M, 1Y)
- Multiple symbol tracking
- Interactive tooltips
- Gradient fills

### PortfolioOverview.tsx
**Data**: API endpoints status
**Visualization**: List with progress indicators
**Features**:
- Health status display
- Uptime percentage
- Response latency
- Request metrics

### DeploymentTracker.tsx
**Data**: Deployment history
**Visualization**: Status cards with progress
**Features**:
- Deployment timeline
- Version tracking
- Health indicators
- Rollback capability

### InvestmentAnalytics.tsx
**Data**: Returns, benchmark, inflation data
**Visualization**: Bar chart comparison
**Features**:
- Performance metrics
- Risk analysis
- Sharpe ratio
- Max drawdown
- Volatility tracking

### AIWorkflow.tsx
**Data**: Workflow status and progress
**Visualization**: Status cards with progress bars
**Features**:
- Workflow tracking
- Task completion
- AI recommendations
- Status indicators

### DeveloperMetrics.tsx
**Data**: Build stats, test coverage, commits
**Visualization**: Line chart with activity list
**Features**:
- Build performance
- Test coverage percentage
- Commit history
- Success rate

### MarketHeatmap.tsx
**Data**: Sector performance data
**Visualization**: Color-coded grid
**Features**:
- Sector allocation
- Performance visualization
- Top performers list
- Interactive cells

### FinancialMetrics.tsx
**Data**: Key metrics and indicators
**Visualization**: Metric cards with icons
**Features**:
- Portfolio value
- Daily gains
- YTD returns
- Risk scores

## Component Props Pattern

All widget components follow a consistent pattern:

```typescript
interface ComponentProps {
  data: any
}

export default function Component({ data }: ComponentProps) {
  // Component logic
}
```

## Styling System

### Tailwind Classes Used
- `card-gradient` - Card background with gradient
- `glass-effect` - Glassmorphic effect
- `glow-text` - Gradient text effect
- `pulse-glow` - Pulsing glow animation
- `fade-in` - Fade in animation
- `slide-in` - Slide in animation

### Color Scheme
- **Brand**: Sky blue (0ea5e9)
- **Dark**: Dark grays (900-950)
- **Status**: Green (success), Red (danger), Yellow (warning)

## Data Flow

```
App Component
├─ generateMockData() - Generate initial data
├─ setInterval() - Update data every 5 seconds
└─ DashboardGrid
   ├─ Widget 1
   ├─ Widget 2
   ├─ Widget 3
   └─ ...more widgets
```

## Responsive Breakpoints

- **Mobile**: Default (< 768px)
- **Tablet**: md (768px - 1024px)
- **Desktop**: lg (1024px+)

## State Management

Currently using React hooks:
- `useState` - Component state
- `useEffect` - Side effects and data updates
- `useCallback` - Memoized callbacks (where needed)

## Real-time Updates

Components receive updated data through:
1. Parent component state updates
2. 5-second refresh interval
3. WebSocket events (future implementation)

## Performance Considerations

- Lazy load widget components
- Optimize chart rendering with Recharts
- Memoize expensive calculations
- Use React.memo() for non-data components

## Adding New Components

1. Create file in `components/` or `components/widgets/`
2. Define TypeScript interface
3. Import required icons from lucide-react
4. Use Tailwind classes for styling
5. Follow consistent prop naming

## Best Practices

- Keep components focused and reusable
- Use TypeScript for type safety
- Import icons from lucide-react
- Apply Tailwind utility classes
- Add comments for complex logic
- Test responsive layouts

---

**Component Documentation**
Last updated: May 2026
