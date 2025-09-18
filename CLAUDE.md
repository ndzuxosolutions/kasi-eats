# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Kasi Eats is a food delivery platform targeting underserved South African markets including townships, smaller cities, and informal settlements. The platform connects local restaurants with customers through delivery drivers, emphasizing affordability, local payment methods, and cultural relevance.

## Essential Development Commands

### API Development (Node.js + TypeScript + Prisma)
```bash
# Run API in Docker (recommended)
docker compose up api -d
curl http://localhost:3008/health

# API development outside Docker
cd api
npm run dev                    # Start development server with hot reload
npm run db:generate           # Generate Prisma client after schema changes
npm run db:push              # Push schema changes to database
npm run db:migrate           # Run database migrations
npm run test                 # Run API unit tests
npm run lint                 # Check code style
npm run build                # Build for production

# Database operations via Docker
docker exec kasi_eats_db psql -U postgres -d kasi_eats
docker exec -i kasi_eats_db psql -U postgres -d kasi_eats < seed-data.sql
```

### Frontend Applications
```bash
# Restaurant Manager (Business Management)
cd restaurant-manager
npm start:3002               # Start on port 3002 (integrates with API on 3008)
npm test                     # Run unit tests with Jest + React Testing Library
npm run build               # Production build

# Restaurant Dashboard (Kitchen Operations)
cd restaurant-dashboard
npm start                   # Start on port 3001
npm test                   # Run tests
npm run test:coverage     # Run tests with coverage reports
```

### Docker Operations
```bash
# Core services (recommended for development)
docker compose up postgres redis api -d

# Full platform
docker compose up

# Database with admin tools
docker compose --profile dev up -d          # Includes PgAdmin on port 8080

# Logs and debugging
docker compose logs -f api
docker logs kasi_eats_api
docker exec kasi_eats_db psql -U postgres -d kasi_eats -c "\dt"

# Rebuild after code changes
docker compose build api
docker compose restart api
```

## Project Awareness & Context
- **Docker-First Development** - Always use Docker for database and API. Everything must work perfectly through Docker containers.
- **Database Integration** - PostgreSQL + PostGIS running in Docker on port 5432, API connects via Docker networking
- **Real Data Testing** - Database is seeded with authentic South African restaurant data for realistic testing
- **API-Frontend Integration** - Restaurant Manager (port 3002) connects to API (port 3008) for real data
- **Multi-App Architecture** - Separate applications for different user roles (dashboard vs. manager)
- **For Maximum efficiency, whenever you need to perform multiple independent operations, such as research, invoke all relevant tools simultaneously, rather than sequentially.**

## Technical Architecture

**Multi-platform Architecture:**
- Customer App: React Native + Kinde SDK
- Driver App: React Native + Kinde SDK
- Restaurant Dashboard: React.js + Material-UI + Kinde SDK (Real-time operations)
- Restaurant Manager: React.js + Material-UI + Kinde SDK (Business management)
- Admin Panel: React.js + Material-UI + Kinde SDK

**Restaurant Applications Separation:**
Following industry best practices (Uber Eats, DoorDash), we maintain separate applications:

- **Restaurant Dashboard**: Tablet-optimized for kitchen operations
  - Real-time order management and status updates
  - what3words delivery tracking
  - Simple, touch-friendly interface for staff
  - Kitchen workflow optimization

- **Restaurant Manager**: Desktop/web-optimized for business management
  - Business analytics and reporting
  - Menu management and pricing
  - Staff scheduling and management
  - Financial reporting and commission tracking
  - Marketing tools and promotions
  - Multi-location management

**Backend Stack:**
- **API Server**: Node.js + Express.js + TypeScript (Dockerized on port 3008)
- **Database**: PostgreSQL + PostGIS + Redis (Dockerized)
- **ORM**: Prisma with type-safe database operations and camelCase to snake_case mapping
- **Authentication**: Kinde SDK (Multi-tenant with organization isolation)
- **Real-time**: Socket.io + Redis for order tracking
- **Spatial**: PostGIS for location queries, what3words integration
- **Payments**: PayFast + Peach Payments (South African providers)

**Development Environment:**
- Docker Compose for local development
- PostgreSQL with PostGIS extension for spatial data
- Redis for caching and real-time features

## Key Integration: what3words + PostGIS

This project has a unique focus on what3words integration for South African township deliveries. The what3words system provides precise 3m x 3m location accuracy, crucial for delivering to informal settlements and areas without formal addresses.

**Database Design:**
- Enhanced customer addresses with what3words fields
- Multi-level caching (memory + database) for API optimization
- PostGIS spatial indexing for location queries
- Support for local South African languages (English, Afrikaans, Zulu, Xhosa)

**Key Features:**
- what3words address validation and auto-suggest
- Reverse geocoding with caching
- Township landmark suggestions
- Driver navigation assistance
- Offline capability planning

## Database Schema & Architecture

**Current Implementation:**
- **PostgreSQL + PostGIS** running in Docker container `kasi_eats_db`
- **Database**: `kasi_eats` with spatial extensions enabled
- **Schema**: Manually created tables with snake_case naming
- **Prisma Mapping**: TypeScript models map to database columns via `@map("column_name")`
- **Seeded Data**: Real South African restaurant data (Mama's Kitchen in Soweto)

**Key Tables:**
- `users` - Kinde-synchronized user accounts with SA phone validation
- `restaurants` - PostGIS location data, delivery radius, commission tracking
- `customer_addresses` - what3words integration (`what3words`, `w3w_lat`, `w3w_lng`)
- `orders` - Full order lifecycle with delivery tracking
- `menu_items` - Restaurant menus with dietary tags and pricing
- `reviews` - Customer feedback system
- `order_items` - Order line items with special requests

**Spatial Features:**
- PostGIS `POINT` types for precise location storage
- Spatial indexing for efficient location-based queries
- what3words caching for South African township deliveries

## API Patterns

**Authentication:** All endpoints use Kinde JWT tokens with organization-based authorization
**Response Format:** Standardized JSON responses with success/error structure
**Error Handling:** Comprehensive error codes for business logic scenarios
**Real-time:** WebSocket integration for order tracking and driver location updates

## South African Market Focus

**Localization:**
- Multi-language support (English, Afrikaans, Zulu, Xhosa)
- ZAR currency formatting
- South African phone number validation (+27)
- POPIA compliance for data protection

**Payment Integration:**
- PayFast for local payment processing
- Peach Payments for card transactions
- Cash on delivery support
- Mobile money integration planning

## Development Guidelines

**Spatial Data:**
- Always use PostGIS functions for location queries
- Implement proper spatial indexing for performance
- Cache what3words API responses aggressively
- Consider offline capabilities for poor connectivity areas

**Multi-tenancy:**
- Restaurant data is isolated by Kinde organization
- Driver verification is organization-specific
- Customer data is shared across all restaurants

**Performance:**
- Use Redis for caching frequently accessed data
- Implement database connection pooling
- Optimize spatial queries with proper indexing
- Monitor what3words API usage to manage costs

## Testing & Reliability
- **Always create unit tests for new features** (functions, classes, routes, etc).
- **After updating any logic**, check whether existing unit tests need to be updated. If so, do it.
- **Tests should live in a `/tests` folder** mirroring the main app structure.
  - Include at least:
    - 1 test for expected use
    - 1 edge case
    - 1 failure case

## Documentation & Explainability
- **Update `README.md`** when new features are added, dependencies change, or setup steps are modified.
- **Comment non-obvious code** and ensure everything is understandable to a mid-level developer.
- When writing complex logic, **add an inline `# Reason:` comment** explaining the why, not just the what.

## AI Behavior Rules
- **Never assume missing context. Ask questions if uncertain.**
- **Never hallucinate libraries or functions** – only use known, verified packages.
- **Always confirm file paths and module names** exist before referencing them in code or tests.
- **Never delete or overwrite existing code** unless explicitly instructed to so.
- **Any markdown file created should be kept in the 'docs' folder** 
- **Never use dummy data or example data** 

## Docker Configuration & Deployment

**Current Stack:**
```yaml
# Core services (always running)
postgres:        # kasi_eats_db on port 5432
redis:           # kasi_eats_redis on port 6379
api:             # kasi_eats_api on port 3008 (external)

# Frontend applications (run as needed)
restaurant-manager:    # Port 3002, connects to API port 3008
restaurant-dashboard:  # Port 3001

# Development tools (--profile dev)
pgadmin:        # Port 8080 for database GUI
```

**Environment Configuration:**
- **API Container**: Uses Docker networking (`postgres:5432`, `redis:6379`)
- **Local Development**: Uses localhost ports for external connections
- **Database**: PostgreSQL with PostGIS extension, persistent volumes
- **SSL Handling**: Debian-based containers avoid Alpine SSL issues with Prisma

**Required Environment Variables:**
```bash
# Database
DB_PASSWORD=password123

# Kinde Authentication (multi-tenant)
KINDE_DOMAIN=https://your-domain.kinde.com
KINDE_CLIENT_ID=your_client_id
KINDE_CLIENT_SECRET=your_secret

# South African Services
WHAT3WORDS_API_KEY=your_key
PAYFAST_MERCHANT_ID=your_id
GOOGLE_MAPS_API_KEY=your_key
```

**Key Architecture Decisions:**
- **Separate Applications**: Restaurant Dashboard (kitchen) vs Restaurant Manager (business)
- **Docker Networking**: Containers communicate via service names, not localhost
- **Database Seeding**: SQL scripts executed directly in containers for reliability
- **Prisma Integration**: Type-safe ORM with field mapping for existing database schema

## Important Development Notes

**Database Operations:**
- Always use `docker exec kasi_eats_db psql` for direct database access
- Prisma schema changes require `docker compose build api` and container restart
- Database is pre-seeded with "Mama's Kitchen" in Soweto with realistic South African data

**API Integration:**
- Restaurant Manager frontend connects to API on port 3008
- API has graceful fallback to mock data if database connection fails
- All API endpoints return formatted ZAR currency and South African addresses

**Testing Requirements:**
- Every new feature requires unit tests (expected use, edge case, failure case)
- Use Docker for testing database operations: `docker compose exec api npm test`
- Frontend tests use React Testing Library: `npm test` in respective app directories

**Common Debugging:**
- API logs: `docker logs kasi_eats_api --tail 20`
- Database connection: `docker exec kasi_eats_db psql -U postgres -d kasi_eats -c "SELECT 1;"`
- Health checks: `curl http://localhost:3008/health`
- Check running containers: `docker compose ps`