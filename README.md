# 🚚 LogiFlow - Supply Chain Digital Twin

A sophisticated real-time supply chain digital twin application built with Next.js, featuring interactive visualization, route optimization, and network resilience analysis for the Bengaluru, India region.

![Next.js](https://img.shields.io/badge/Next.js-15.1.0-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)
![Neo4j](https://img.shields.io/badge/Neo4j-Graph_DB-008CC1?style=flat-square&logo=neo4j)
![Redis](https://img.shields.io/badge/Redis-Cache-DC382D?style=flat-square&logo=redis)

## 🌟 Features

### Core Capabilities
- **🗺️ Interactive Map Visualization**: Real-time vehicle tracking on an interactive Leaflet map centered on Bengaluru
- **🚛 Vehicle Analytics**: Comprehensive fleet monitoring with status tracking and performance metrics
- **🎯 Route Optimization**: A* algorithm implementation for efficient route planning
- **📊 Event Logging**: Real-time event tracking and historical log display
- **🔒 Geofencing**: Dynamic zone management with entry/exit detection and alerts
- **🔗 Network Resilience**: Supply chain network analysis with critical node identification
- **⚙️ Settings Panel**: Simulation controls and configuration management

### Technical Highlights
- **Graph Database**: Neo4j integration for complex supply chain network modeling
- **Real-time Caching**: Redis for high-performance data caching and pub/sub messaging
- **Modern UI**: Responsive design with TailwindCSS and smooth animations
- **Server Actions**: Next.js 15 server actions for efficient data handling

## 🏗️ Architecture

```
LogiFlow/
├── app/                          # Next.js App Router
│   ├── dashboard/               # Dashboard pages
│   │   ├── analytics/          # Vehicle analytics
│   │   ├── events/             # Event logging
│   │   ├── geofencing/         # Geofencing management
│   │   ├── network/            # Network resilience
│   │   ├── routes/             # Route optimization
│   │   └── settings/           # Settings panel
│   ├── actions.js              # Server actions
│   ├── layout.js               # Root layout
│   └── page.js                 # Home page
├── components/                  # React components
│   ├── Map/                    # Map components
│   │   ├── MapWrapper.jsx      # Client-side map wrapper
│   │   └── SupplyChainMap.jsx  # Main map component
│   ├── EventLog.jsx            # Event logging UI
│   ├── Geofencing.jsx          # Geofencing controls
│   ├── NetworkResilience.jsx   # Network analysis
│   ├── RouteOptimizer.jsx      # Route planning
│   ├── Settings.jsx            # Settings UI
│   └── VehicleAnalytics.jsx    # Analytics dashboard
├── lib/                        # Utilities
│   ├── neo4j.js               # Neo4j client
│   └── redis.js               # Redis client
├── scripts/                    # Database scripts
│   └── seed.mjs               # Data seeding for Bengaluru
└── public/                     # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (for Neo4j and Redis)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/BHARGAVC27/LogiFlow.git
   cd LogiFlow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEO4J_URI=bolt://localhost:7687
   NEO4J_USER=neo4j
   NEO4J_PASSWORD=password
   REDIS_URL=redis://localhost:6379
   ```

4. **Start the database services**
   ```bash
   docker-compose up -d
   ```

5. **Seed the database**
   ```bash
   node scripts/seed.mjs
   ```
   This will populate Neo4j with Bengaluru-based supply chain data including warehouses, distribution centers, and retail locations.

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open the application**
   
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📊 Database Schema

### Neo4j Graph Model

**Nodes:**
- `Location`: Warehouses, distribution centers, and retail stores
  - Properties: `id`, `name`, `type`, `lat`, `lng`, `address`, `capacity`

**Relationships:**
- `CONNECTED_TO`: Supply chain connections between locations
  - Properties: `distance`, `avgTime`, `cost`

### Redis Data Structures

- **Vehicle State**: Hash maps for real-time vehicle positions and status
- **Event Stream**: Sorted sets for event logging with timestamps
- **Geofence Zones**: Geo-spatial data for zone boundaries
- **Cache**: Optimized route calculations and network metrics

## 🎯 Key Algorithms

### Route Optimization (A* Algorithm)
- Heuristic-based pathfinding for efficient route planning
- Considers distance, time, and cost factors
- Real-time route recalculation based on traffic and events

### Network Resilience Analysis
- Identifies critical nodes using centrality measures
- Calculates network redundancy and vulnerability
- Suggests alternative routes for high-risk connections

### Geofencing
- Real-time position monitoring against defined zones
- Entry/exit event detection and alerting
- Zone-based analytics and reporting

## 🛠️ Technology Stack

| Category | Technology |
|----------|-----------|
| **Frontend** | Next.js 15.1.0, React 19, TailwindCSS |
| **Mapping** | Leaflet, React-Leaflet |
| **Database** | Neo4j (Graph DB) |
| **Caching** | Redis |
| **Styling** | TailwindCSS, CSS Modules |
| **Icons** | Lucide React |

## 📱 Features Walkthrough

### Dashboard
- Overview of active vehicles, routes, and network status
- Real-time metrics and KPIs
- Quick access to all modules

### Vehicle Analytics
- Live vehicle tracking on map
- Status monitoring (Active, Idle, In Transit, Maintenance)
- Performance metrics and historical data

### Route Optimization
- Select origin and destination from supply chain network
- Calculate optimal routes using A* algorithm
- Visualize routes on interactive map
- View distance, time, and cost estimates

### Event Logging
- Real-time event stream
- Event type filtering (Info, Warning, Error, Success)
- Historical event search and analysis

### Geofencing
- Create and manage geofence zones
- Real-time entry/exit detection
- Zone-based alerts and notifications
- Visual zone boundaries on map

### Network Resilience
- Analyze supply chain network structure
- Identify critical nodes and connections
- Assess network vulnerability
- Suggest redundancy improvements

## 🔧 Configuration

### Simulation Settings
Access via Settings panel to configure:
- Simulation speed
- Number of active vehicles
- Event generation frequency
- Alert thresholds

## 📈 Performance Optimizations

- **Server-Side Rendering**: Optimized initial page loads
- **Redis Caching**: Sub-millisecond data retrieval
- **Graph Queries**: Efficient Neo4j Cypher queries
- **Dynamic Imports**: Code splitting for faster load times
- **Memoization**: React optimization for complex calculations

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Bhargav C**
- GitHub: [@BHARGAVC27](https://github.com/BHARGAVC27)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Maps powered by [Leaflet](https://leafletjs.com/)
- Graph database by [Neo4j](https://neo4j.com/)
- Caching by [Redis](https://redis.io/)

---

**Note**: This is a demonstration project built for portfolio purposes. For production use, additional security measures, error handling, and scalability considerations should be implemented.
