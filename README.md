# Kasi Eats - Food Delivery Platform

Kasi Eats is a food delivery platform targeting underserved South African markets including townships, smaller cities, and informal settlements. The platform connects local restaurants with customers through delivery drivers, emphasizing affordability, local payment methods, and cultural relevance.

## 🚀 Quick Start

### Prerequisites

- **Docker Desktop** - Required for running the full development environment
- **Node.js 18+** - For local development outside Docker
- **Git** - For version control

### Initial Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kasi-eats
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start with Docker (Recommended)**
   ```bash
   # Start database services
   docker-compose up -d postgres redis
   
   # Start restaurant dashboard
   docker-compose up restaurant-dashboard
   ```

4. **Access the applications**
   - Restaurant Dashboard: http://localhost:3001
   - PgAdmin (Database UI): http://localhost:8080 (with dev profile)
   - PostgreSQL: localhost:5432
   - Redis: localhost:6379

## 🏗️ Project Structure

```
kasi-eats/
├── restaurant-dashboard/     # React.js Kitchen Dashboard (Real-time operations)
├── restaurant-manager/       # React.js Restaurant Manager (Business management)
├── api/                     # Node.js API Server (future)
├── customer-app/            # React Native Customer App (future)
├── driver-app/              # React Native Driver App (future)
├── admin-panel/             # React.js Admin Panel (future)
├── database/
│   └── init/               # Database initialization scripts
├── tests/                  # Unit and integration tests
├── docs/                   # Project documentation
├── docker-compose.yml      # Docker configuration
└── .env                    # Environment variables
```

## 🛠️ Development Commands

### Restaurant Dashboard

```bash
cd restaurant-dashboard

# Install dependencies
npm install

# Start development server
npm start

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Build for production
npm run build

# Lint code
npm run lint
npm run lint:fix
```

### Docker Commands

```bash
# Start all services
docker-compose up

# Start specific services
docker-compose up postgres redis

# Start with dev tools (includes PgAdmin)
docker-compose --profile dev up

# Stop all services
docker-compose down

# View logs
docker-compose logs -f restaurant-dashboard

# Rebuild containers
docker-compose build --no-cache
```

### Database Management

```bash
# Start database only
docker-compose up -d postgres

# Run database migrations (when API is ready)
docker-compose exec api npm run migrate

# Access database directly
docker-compose exec postgres psql -U postgres -d kasi_eats

# Access PgAdmin (dev profile)
docker-compose --profile dev up -d
# Then visit http://localhost:8080
```

## 🧪 Testing

The project follows comprehensive testing practices:

### Unit Tests
- **Location**: `tests/` directory mirroring app structure
- **Framework**: Jest + React Testing Library
- **Coverage Target**: >80%

### Running Tests

```bash
# Restaurant Dashboard tests
cd restaurant-dashboard
npm test

# Run all tests with coverage
npm run test:coverage

# Run tests in Docker
docker-compose exec restaurant-dashboard npm test
```

### Test Structure
Each component/page should have:
- 1 test for expected use
- 1 edge case test  
- 1 failure case test

## 🔧 Configuration

### Environment Variables

Key environment variables (see `.env.example` for complete list):

```bash
# Database
DB_PASSWORD=password123

# Kinde Authentication
KINDE_DOMAIN=https://your-kinde-domain.kinde.com
KINDE_CLIENT_ID=your_client_id

# Google Maps (for delivery)
GOOGLE_MAPS_API_KEY=your_google_maps_key

# what3words (for township delivery)
WHAT3WORDS_API_KEY=your_what3words_api_key

# Payment Providers (South African)
PAYFAST_MERCHANT_ID=your_payfast_merchant_id
PEACH_ENTITY_ID=your_peach_entity_id
```

### Database Configuration

The project uses PostgreSQL with PostGIS extension for spatial data:

- **PostGIS**: For location-based queries and what3words integration
- **Redis**: For caching and real-time features
- **Prisma**: ORM for database operations (when API is implemented)

## 🌍 South African Market Features

### what3words Integration
- Precise 3m x 3m location accuracy for township deliveries
- Multi-language support (English, Afrikaans, Zulu, Xhosa)
- Offline capability for poor connectivity areas
- Driver navigation assistance

### Local Payment Methods
- PayFast integration for South African payments
- Peach Payments for card transactions
- Cash on delivery support
- Mobile money integration (planned)

### Localization
- Multi-language UI support
- ZAR currency formatting
- South African phone number validation (+27)
- POPIA compliance for data protection

## 🔐 Authentication & Authorization

### Kinde Integration
The platform uses Kinde for comprehensive authentication and authorization:

- **Multi-tenant Organization Support**: Each restaurant operates as a separate organization
- **Role-Based Access Control (RBAC)**: Different permission levels for different staff types
- **JWT Token Management**: Automatic token refresh and secure API communication
- **Professional Login Flow**: Branded login pages with restaurant code support

### User Roles & Permissions

#### Restaurant Owner
- **Role**: `restaurant_owner`
- **Permissions**: All permissions including `manage:restaurant`
- **Access**: Full access to Restaurant Manager app including settings

#### Restaurant Manager
- **Role**: `restaurant_manager`
- **Permissions**: `manage:menu`, `view:analytics`, `view:customers`, `manage:marketing`, `view:finance`
- **Access**: Restaurant Manager app (excluding owner-only settings)

#### Restaurant Staff
- **Role**: `restaurant_staff`
- **Permissions**: `view:orders`, basic dashboard access
- **Access**: Restaurant Dashboard app for kitchen operations

### Authentication Flow

1. **User Authentication**: Users sign in through Kinde-powered login
2. **Organization Context**: Users are associated with their restaurant organization
3. **Role Validation**: App checks user roles and permissions
4. **Route Protection**: Protected routes enforce permission requirements
5. **API Security**: All API calls include JWT tokens with automatic refresh

### Setup Instructions

1. **Kinde Account Setup**
   ```bash
   # Create account at https://kinde.com
   # Set up applications for each frontend app
   # Configure callback URLs and permissions
   ```

2. **Environment Configuration**
   ```env
   REACT_APP_KINDE_DOMAIN=https://your-domain.kinde.com
   REACT_APP_KINDE_CLIENT_ID=your_client_id
   REACT_APP_KINDE_REDIRECT_URI=http://localhost:3005/kinde-callback
   REACT_APP_KINDE_LOGOUT_URI=http://localhost:3005
   ```

3. **Role & Permission Setup**
   - Configure roles in Kinde dashboard
   - Set up permissions for each feature
   - Assign users to appropriate organizations

### Security Features

- **JWT Token Security**: Secure token storage and automatic refresh
- **Permission-Based UI**: UI elements hidden based on user permissions
- **Protected Routes**: Route-level access control
- **Organization Isolation**: Data scoped to user's restaurant organization
- **Graceful Error Handling**: Clear error messages for auth failures

## 📱 Applications

### Restaurant Dashboard (Current)
- **Technology**: React.js + Material-UI + Kinde Auth
- **Features**: Order management, menu control, analytics
- **Port**: 3001

### Restaurant Manager (Current)
- **Technology**: React.js + Material-UI + Kinde Auth
- **Features**: Business management, menu management, analytics, customer management, marketing
- **Port**: 3005
- **Authentication**: Full Kinde integration with role-based access control

### Planned Applications
- **Customer App**: React Native mobile app
- **Driver App**: React Native with navigation
- **Admin Panel**: React.js management interface
- **API Server**: Node.js + Express + TypeScript

## 🚀 Deployment

### Production Deployment
- **Cloud Provider**: AWS Cape Town or Azure South Africa
- **Container Orchestration**: Kubernetes or Docker Swarm
- **Database**: Managed PostgreSQL with read replicas
- **CDN**: CloudFlare for static assets

### CI/CD Pipeline
GitHub Actions workflow for:
- Unit and integration testing
- Code linting and type checking
- Docker image building
- Automated deployment

## 🤝 Contributing

### Development Guidelines

1. **Always create unit tests** for new features
2. **Update tests** when modifying existing logic
3. **Use Docker** for development and testing
4. **Follow naming conventions** and file structure
5. **Update README.md** when adding features or changing setup

### Code Standards
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Material-UI components and design system

## 📚 Documentation

- **Technical Specs**: See `docs/kasi_eats_prd.md`
- **what3words Integration**: See `docs/what3words_postgis_integration.md`
- **API Documentation**: Generated from code (when implemented)

## 🆘 Troubleshooting

### Common Issues

1. **Docker Desktop not running**
   ```bash
   # Start Docker Desktop application
   # Then retry docker-compose commands
   ```

2. **Port conflicts**
   ```bash
   # Check what's using the ports
   netstat -an | findstr "3001"
   # Kill process or change port in docker-compose.yml
   ```

3. **Package installation issues**
   ```bash
   # Clear npm cache
   npm cache clean --force
   # Delete node_modules and package-lock.json
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Database connection issues**
   ```bash
   # Check if PostgreSQL container is running
   docker-compose ps
   # Check logs
   docker-compose logs postgres
   ```

## 📄 License

[Add your license information here]

## 📞 Support

For development issues, check:
1. This README troubleshooting section
2. Docker and database logs
3. Browser console for frontend issues
4. Network tab for API communication issues

---

**Built with ❤️ for South African communities**