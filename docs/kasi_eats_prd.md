# Kasi Eats - Product Requirements Document (PRD)

## Executive Summary

**Product Name**: Kasi Eats  
**Version**: 1.0 (MVP)  
**Target Market**: Underserved South African cities, townships, and smaller urban areas  
**Platform Type**: Multi-platform food delivery marketplace  
**Tech Stack**: React Native, Node.js, PostgreSQL, Docker, Kinde Auth  

## Product Overview

Kasi Eats is a food delivery platform targeting South African markets not served by Uber Eats, focusing on townships, smaller cities, and underserved urban areas. The platform connects local restaurants with customers through a network of delivery drivers, emphasizing affordability, local payment methods, and cultural relevance.

## Technical Architecture

### Technology Stack
```
Frontend:
├── Customer App: React Native + Kinde SDK
├── Driver App: React Native + Kinde SDK  
├── Restaurant Dashboard: React.js + Material-UI + Kinde SDK
└── Admin Panel: React.js + Material-UI + Kinde SDK

Backend:
├── API Server: Node.js + Express.js + TypeScript
├── Database: PostgreSQL + PostGIS + Redis
├── Authentication: Kinde (Multi-tenant)
├── ORM: Prisma
├── Real-time: Socket.io + Redis
├── File Storage: AWS S3 / Local (MVP)
├── Maps: Google Maps API + PostGIS
└── Payments: PayFast + Peach Payments

Infrastructure:
├── Development: Docker Compose
├── Production: AWS Cape Town / Azure South Africa
├── CDN: CloudFlare
├── Monitoring: Sentry + Custom Analytics
└── CI/CD: GitHub Actions
```

### Database Schema (PostgreSQL + PostGIS)

#### Core Tables
```sql
-- Users (synced with Kinde)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    kinde_id VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    avatar_url TEXT,
    preferred_language VARCHAR(5) DEFAULT 'en',
    role user_role NOT NULL DEFAULT 'customer',
    is_active BOOLEAN DEFAULT true,
    email_verified_at TIMESTAMP WITH TIME ZONE,
    phone_verified_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Restaurants
CREATE TABLE restaurants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    kinde_org_id VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    cuisine_types TEXT[] NOT NULL,
    logo_url TEXT,
    banner_url TEXT,
    
    -- Location data (PostGIS)
    location GEOMETRY(POINT, 4326) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    province VARCHAR(100) NOT NULL,
    postal_code VARCHAR(10),
    delivery_radius INTEGER DEFAULT 5000, -- meters
    
    -- Contact information
    phone VARCHAR(20),
    email VARCHAR(255),
    whatsapp_number VARCHAR(20),
    
    -- Business details
    business_registration VARCHAR(50),
    tax_number VARCHAR(20),
    bank_details JSONB,
    
    -- Operational settings
    commission_rate DECIMAL(5,2) DEFAULT 20.00,
    delivery_fee DECIMAL(8,2) DEFAULT 15.00,
    minimum_order_amount DECIMAL(8,2) DEFAULT 50.00,
    average_prep_time INTEGER DEFAULT 30, -- minutes
    
    -- Status and ratings
    is_active BOOLEAN DEFAULT true,
    is_verified BOOLEAN DEFAULT false,
    is_featured BOOLEAN DEFAULT false,
    rating DECIMAL(3,2) DEFAULT 0.00,
    total_reviews INTEGER DEFAULT 0,
    
    -- Operational hours
    operating_hours JSONB NOT NULL,
    
    -- Certifications
    halaal_certified BOOLEAN DEFAULT false,
    kosher_certified BOOLEAN DEFAULT false,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Menu categories
CREATE TABLE menu_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Menu items
CREATE TABLE menu_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
    category_id UUID REFERENCES menu_categories(id) ON DELETE SET NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(8,2) NOT NULL,
    discounted_price DECIMAL(8,2),
    image_url TEXT,
    prep_time INTEGER DEFAULT 15, -- minutes
    calories INTEGER,
    is_available BOOLEAN DEFAULT true,
    is_vegetarian BOOLEAN DEFAULT false,
    is_vegan BOOLEAN DEFAULT false,
    is_halaal BOOLEAN DEFAULT false,
    allergens TEXT[],
    spice_level INTEGER CHECK (spice_level BETWEEN 0 AND 5),
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number VARCHAR(20) UNIQUE NOT NULL,
    customer_id UUID NOT NULL REFERENCES users(id),
    restaurant_id UUID NOT NULL REFERENCES restaurants(id),
    driver_id UUID REFERENCES users(id),
    
    -- Status tracking
    status order_status DEFAULT 'pending',
    payment_status payment_status DEFAULT 'pending',
    payment_method payment_method,
    
    -- Location data (PostGIS)
    delivery_address TEXT NOT NULL,
    delivery_location GEOMETRY(POINT, 4326) NOT NULL,
    delivery_instructions TEXT,
    restaurant_location GEOMETRY(POINT, 4326) NOT NULL,
    
    -- Contact information
    customer_phone VARCHAR(20),
    customer_name VARCHAR(200),
    
    -- Financial data (ZAR cents to avoid floating point issues)
    subtotal INTEGER NOT NULL, -- cents
    delivery_fee INTEGER DEFAULT 0,
    service_fee INTEGER DEFAULT 0,
    discount_amount INTEGER DEFAULT 0,
    total_amount INTEGER NOT NULL,
    commission_amount INTEGER,
    driver_fee INTEGER,
    
    -- Timestamps
    placed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    accepted_at TIMESTAMP WITH TIME ZONE,
    ready_at TIMESTAMP WITH TIME ZONE,
    picked_up_at TIMESTAMP WITH TIME ZONE,
    delivered_at TIMESTAMP WITH TIME ZONE,
    cancelled_at TIMESTAMP WITH TIME ZONE,
    
    -- Estimated times
    estimated_prep_time INTEGER, -- minutes
    estimated_delivery_time INTEGER, -- minutes
    
    -- Special instructions and notes
    special_instructions TEXT,
    restaurant_notes TEXT,
    driver_notes TEXT,
    cancellation_reason TEXT,
    
    -- Rating and feedback
    customer_rating INTEGER CHECK (customer_rating BETWEEN 1 AND 5),
    customer_review TEXT,
    restaurant_rating INTEGER CHECK (restaurant_rating BETWEEN 1 AND 5),
    driver_rating INTEGER CHECK (driver_rating BETWEEN 1 AND 5),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order items
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    menu_item_id UUID NOT NULL REFERENCES menu_items(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price INTEGER NOT NULL, -- cents
    total_price INTEGER NOT NULL, -- cents
    special_instructions TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Drivers
CREATE TABLE drivers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    kinde_org_id VARCHAR(255) NOT NULL, -- driver organization
    
    -- Personal information
    id_number VARCHAR(20) UNIQUE,
    date_of_birth DATE,
    address TEXT,
    emergency_contact_name VARCHAR(200),
    emergency_contact_phone VARCHAR(20),
    
    -- Vehicle information
    vehicle_type vehicle_type NOT NULL,
    vehicle_make VARCHAR(100),
    vehicle_model VARCHAR(100),
    vehicle_year INTEGER,
    vehicle_color VARCHAR(50),
    vehicle_registration VARCHAR(20),
    
    -- Documentation
    drivers_license_number VARCHAR(50),
    drivers_license_expiry DATE,
    vehicle_license_expiry DATE,
    insurance_policy_number VARCHAR(100),
    insurance_expiry DATE,
    
    -- Document uploads
    id_document_url TEXT,
    drivers_license_url TEXT,
    vehicle_registration_url TEXT,
    insurance_certificate_url TEXT,
    profile_photo_url TEXT,
    
    -- Verification status
    verification_status verification_status DEFAULT 'pending',
    verification_notes TEXT,
    verified_at TIMESTAMP WITH TIME ZONE,
    verified_by UUID REFERENCES users(id),
    
    -- Operational settings
    is_active BOOLEAN DEFAULT true,
    is_available BOOLEAN DEFAULT false,
    current_location GEOMETRY(POINT, 4326),
    last_location_update TIMESTAMP WITH TIME ZONE,
    
    -- Performance metrics
    total_deliveries INTEGER DEFAULT 0,
    successful_deliveries INTEGER DEFAULT 0,
    average_rating DECIMAL(3,2) DEFAULT 0.00,
    total_earnings INTEGER DEFAULT 0, -- cents
    
    -- Working areas
    preferred_areas TEXT[], -- array of city/area names
    maximum_delivery_distance INTEGER DEFAULT 10000, -- meters
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Driver sessions (for tracking active periods)
CREATE TABLE driver_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    driver_id UUID NOT NULL REFERENCES drivers(id) ON DELETE CASCADE,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ended_at TIMESTAMP WITH TIME ZONE,
    start_location GEOMETRY(POINT, 4326),
    end_location GEOMETRY(POINT, 4326),
    total_distance INTEGER DEFAULT 0, -- meters
    total_deliveries INTEGER DEFAULT 0,
    total_earnings INTEGER DEFAULT 0, -- cents
    is_active BOOLEAN DEFAULT true
);

-- Customer addresses
CREATE TABLE customer_addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    label VARCHAR(100), -- e.g., "Home", "Work", "Mom's place"
    address_line_1 TEXT NOT NULL,
    address_line_2 TEXT,
    city VARCHAR(100) NOT NULL,
    province VARCHAR(100) NOT NULL,
    postal_code VARCHAR(10),
    location GEOMETRY(POINT, 4326) NOT NULL,
    delivery_instructions TEXT,
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Promotions and discounts
CREATE TABLE promotions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    discount_type discount_type NOT NULL,
    discount_value DECIMAL(10,2) NOT NULL,
    minimum_order_amount INTEGER DEFAULT 0, -- cents
    maximum_discount_amount INTEGER, -- cents
    usage_limit INTEGER,
    usage_count INTEGER DEFAULT 0,
    valid_from TIMESTAMP WITH TIME ZONE NOT NULL,
    valid_until TIMESTAMP WITH TIME ZONE NOT NULL,
    applicable_to promotion_target DEFAULT 'all',
    restaurant_ids UUID[],
    customer_ids UUID[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Customer promotion usage
CREATE TABLE customer_promotion_usage (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID NOT NULL REFERENCES users(id),
    promotion_id UUID NOT NULL REFERENCES promotions(id),
    order_id UUID NOT NULL REFERENCES orders(id),
    discount_amount INTEGER NOT NULL, -- cents
    used_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(customer_id, promotion_id, order_id)
);

-- Support tickets
CREATE TABLE support_tickets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ticket_number VARCHAR(20) UNIQUE NOT NULL,
    customer_id UUID REFERENCES users(id),
    order_id UUID REFERENCES orders(id),
    category support_category NOT NULL,
    priority support_priority DEFAULT 'medium',
    status support_status DEFAULT 'open',
    subject VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    assigned_to UUID REFERENCES users(id),
    resolved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Support ticket messages
CREATE TABLE support_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ticket_id UUID NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES users(id),
    message TEXT NOT NULL,
    is_internal BOOLEAN DEFAULT false,
    attachments TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Analytics events
CREATE TABLE analytics_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_type VARCHAR(100) NOT NULL,
    user_id UUID REFERENCES users(id),
    session_id VARCHAR(255),
    properties JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enum types
CREATE TYPE user_role AS ENUM ('customer', 'restaurant_owner', 'restaurant_staff', 'driver', 'admin', 'support');
CREATE TYPE order_status AS ENUM ('pending', 'accepted', 'preparing', 'ready', 'picked_up', 'delivered', 'cancelled');
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'failed', 'refunded', 'partial_refund');
CREATE TYPE payment_method AS ENUM ('cash', 'card', 'payfast', 'peach', 'bank_transfer', 'mobile_money');
CREATE TYPE vehicle_type AS ENUM ('car', 'motorbike', 'bicycle', 'scooter', 'bakkie');
CREATE TYPE verification_status AS ENUM ('pending', 'under_review', 'approved', 'rejected', 'expired');
CREATE TYPE discount_type AS ENUM ('percentage', 'fixed_amount', 'free_delivery');
CREATE TYPE promotion_target AS ENUM ('all', 'new_customers', 'specific_customers', 'specific_restaurants');
CREATE TYPE support_category AS ENUM ('order_issue', 'payment_problem', 'delivery_problem', 'account_issue', 'restaurant_issue', 'driver_issue', 'technical_issue', 'general_inquiry');
CREATE TYPE support_priority AS ENUM ('low', 'medium', 'high', 'urgent');
CREATE TYPE support_status AS ENUM ('open', 'in_progress', 'waiting_customer', 'waiting_internal', 'resolved', 'closed');

-- Indexes for performance
CREATE INDEX idx_restaurants_location ON restaurants USING GIST (location);
CREATE INDEX idx_restaurants_city ON restaurants (city);
CREATE INDEX idx_restaurants_cuisine ON restaurants USING GIN (cuisine_types);
CREATE INDEX idx_restaurants_active ON restaurants (is_active) WHERE is_active = true;

CREATE INDEX idx_orders_customer ON orders (customer_id);
CREATE INDEX idx_orders_restaurant ON orders (restaurant_id);
CREATE INDEX idx_orders_driver ON orders (driver_id);
CREATE INDEX idx_orders_status ON orders (status);
CREATE INDEX idx_orders_placed_at ON orders (placed_at);
CREATE INDEX idx_orders_delivery_location ON orders USING GIST (delivery_location);

CREATE INDEX idx_drivers_location ON drivers USING GIST (current_location);
CREATE INDEX idx_drivers_available ON drivers (is_available) WHERE is_available = true;
CREATE INDEX idx_drivers_verification ON drivers (verification_status);

CREATE INDEX idx_menu_items_restaurant ON menu_items (restaurant_id);
CREATE INDEX idx_menu_items_category ON menu_items (category_id);
CREATE INDEX idx_menu_items_available ON menu_items (is_available) WHERE is_available = true;

CREATE INDEX idx_customer_addresses_customer ON customer_addresses (customer_id);
CREATE INDEX idx_customer_addresses_location ON customer_addresses USING GIST (location);
```

## API Specifications

### Authentication & Authorization

All API endpoints use Kinde JWT tokens. Organization-specific endpoints require appropriate organization membership.

```typescript
// Auth middleware
interface AuthContext {
  user: {
    id: string;
    kindeId: string;
    role: UserRole;
    organizations: string[];
  };
  organization?: string;
}
```

### Customer API Endpoints

#### Authentication
```typescript
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh
POST /api/auth/verify-phone
```

#### User Management
```typescript
GET /api/users/profile
PUT /api/users/profile
POST /api/users/addresses
GET /api/users/addresses
PUT /api/users/addresses/:id
DELETE /api/users/addresses/:id
```

#### Restaurant Discovery
```typescript
// Get restaurants near location
GET /api/restaurants/nearby
Query: {
  lat: number;
  lng: number;
  radius?: number; // meters, default 5000
  cuisine?: string[];
  minRating?: number;
  deliveryFee?: number;
  openNow?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

Response: {
  restaurants: Restaurant[];
  total: number;
  page: number;
  hasMore: boolean;
}

// Get restaurant details
GET /api/restaurants/:id
Response: {
  restaurant: Restaurant;
  menu: MenuCategory[];
  reviews: Review[];
  deliveryInfo: {
    estimatedTime: number;
    deliveryFee: number;
    minimumOrder: number;
  };
}
```

#### Menu & Ordering
```typescript
// Get restaurant menu
GET /api/restaurants/:id/menu
Response: {
  categories: MenuCategory[];
  items: MenuItem[];
}

// Calculate order estimate
POST /api/orders/estimate
Body: {
  restaurantId: string;
  items: Array<{
    menuItemId: string;
    quantity: number;
  }>;
  deliveryLocationId: string;
  promoCode?: string;
}

Response: {
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  discount: number;
  total: number;
  estimatedDeliveryTime: number;
}

// Place order
POST /api/orders
Body: {
  restaurantId: string;
  items: Array<{
    menuItemId: string;
    quantity: number;
    specialInstructions?: string;
  }>;
  deliveryAddressId: string;
  paymentMethod: PaymentMethod;
  specialInstructions?: string;
  promoCode?: string;
}

Response: {
  order: Order;
  paymentUrl?: string; // for online payments
}
```

#### Order Management
```typescript
// Get customer orders
GET /api/orders
Query: {
  status?: OrderStatus;
  page?: number;
  limit?: number;
}

// Get order details
GET /api/orders/:id

// Cancel order
PUT /api/orders/:id/cancel
Body: {
  reason: string;
}

// Rate order
PUT /api/orders/:id/rate
Body: {
  restaurantRating: number;
  driverRating?: number;
  review?: string;
}
```

#### Real-time Order Tracking
```typescript
// WebSocket events
socket.on('order:status_update', (data: {
  orderId: string;
  status: OrderStatus;
  estimatedTime?: number;
  driverLocation?: {lat: number, lng: number};
}));

socket.on('driver:location_update', (data: {
  orderId: string;
  location: {lat: number, lng: number};
  estimatedArrival: number;
}));
```

### Restaurant API Endpoints

#### Restaurant Management
```typescript
// Get restaurant profile
GET /api/restaurant/profile
Headers: { 'X-Organization-Id': 'restaurant-org-id' }

// Update restaurant profile
PUT /api/restaurant/profile
Body: {
  name?: string;
  description?: string;
  cuisineTypes?: string[];
  phone?: string;
  operatingHours?: OperatingHours;
  deliveryRadius?: number;
  minimumOrderAmount?: number;
}

// Upload restaurant images
POST /api/restaurant/images
Body: FormData with image files
```

#### Menu Management
```typescript
// Get menu
GET /api/restaurant/menu

// Create menu category
POST /api/restaurant/menu/categories
Body: {
  name: string;
  description?: string;
  displayOrder?: number;
}

// Create menu item
POST /api/restaurant/menu/items
Body: {
  categoryId: string;
  name: string;
  description?: string;
  price: number;
  prepTime?: number;
  isVegetarian?: boolean;
  isVegan?: boolean;
  isHalaal?: boolean;
  allergens?: string[];
  spiceLevel?: number;
}

// Update menu item availability
PUT /api/restaurant/menu/items/:id/availability
Body: {
  isAvailable: boolean;
}

// Bulk update menu items
PUT /api/restaurant/menu/items/bulk
Body: {
  items: Array<{
    id: string;
    isAvailable?: boolean;
    price?: number;
  }>;
}
```

#### Order Management
```typescript
// Get incoming orders
GET /api/restaurant/orders
Query: {
  status?: OrderStatus;
  date?: string;
  page?: number;
  limit?: number;
}

// Accept order
PUT /api/restaurant/orders/:id/accept
Body: {
  estimatedPrepTime: number; // minutes
}

// Reject order
PUT /api/restaurant/orders/:id/reject
Body: {
  reason: string;
}

// Update order status
PUT /api/restaurant/orders/:id/status
Body: {
  status: 'preparing' | 'ready';
  estimatedTime?: number;
}

// Get order details
GET /api/restaurant/orders/:id
```

#### Analytics
```typescript
// Get restaurant analytics
GET /api/restaurant/analytics
Query: {
  period: 'today' | 'week' | 'month' | 'year';
  startDate?: string;
  endDate?: string;
}

Response: {
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  popularItems: MenuItem[];
  busyHours: Array<{hour: number, orderCount: number}>;
  customerRatings: {
    average: number;
    distribution: Record<number, number>;
  };
}
```

### Driver API Endpoints

#### Driver Management
```typescript
// Get driver profile
GET /api/driver/profile

// Update availability
PUT /api/driver/availability
Body: {
  isAvailable: boolean;
  location?: {lat: number, lng: number};
}

// Update location
PUT /api/driver/location
Body: {
  lat: number;
  lng: number;
}
```

#### Delivery Management
```typescript
// Get available deliveries
GET /api/driver/deliveries/available
Query: {
  radius?: number; // meters
}

// Accept delivery
PUT /api/driver/deliveries/:id/accept

// Update delivery status
PUT /api/driver/deliveries/:id/status
Body: {
  status: 'picked_up' | 'delivered';
  location?: {lat: number, lng: number};
  photo?: string; // proof of delivery
}

// Get delivery history
GET /api/driver/deliveries
Query: {
  status?: OrderStatus;
  page?: number;
  limit?: number;
}

// Get earnings summary
GET /api/driver/earnings
Query: {
  period: 'today' | 'week' | 'month';
}

Response: {
  totalEarnings: number;
  totalDeliveries: number;
  averageEarning: number;
  breakdown: Array<{
    date: string;
    earnings: number;
    deliveries: number;
  }>;
}
```

### Admin API Endpoints

#### User Management
```typescript
// Get all users
GET /api/admin/users
Query: {
  role?: UserRole;
  search?: string;
  page?: number;
  limit?: number;
}

// Get user details
GET /api/admin/users/:id

// Update user status
PUT /api/admin/users/:id/status
Body: {
  isActive: boolean;
  reason?: string;
}
```

#### Restaurant Management
```typescript
// Get all restaurants
GET /api/admin/restaurants
Query: {
  status?: 'active' | 'inactive' | 'pending';
  city?: string;
  search?: string;
  page?: number;
  limit?: number;
}

// Approve restaurant
PUT /api/admin/restaurants/:id/approve
Body: {
  commissionRate: number;
  notes?: string;
}

// Suspend restaurant
PUT /api/admin/restaurants/:id/suspend
Body: {
  reason: string;
}
```

#### Driver Management
```typescript
// Get all drivers
GET /api/admin/drivers
Query: {
  verificationStatus?: VerificationStatus;
  city?: string;
  search?: string;
  page?: number;
  limit?: number;
}

// Verify driver
PUT /api/admin/drivers/:id/verify
Body: {
  status: 'approved' | 'rejected';
  notes?: string;
}
```

#### Analytics
```typescript
// Platform analytics
GET /api/admin/analytics
Query: {
  period: 'today' | 'week' | 'month' | 'year';
  metric: 'orders' | 'revenue' | 'users' | 'restaurants';
}

// Real-time dashboard
GET /api/admin/dashboard
Response: {
  activeOrders: number;
  activeDrivers: number;
  todayOrders: number;
  todayRevenue: number;
  recentOrders: Order[];
  systemAlerts: Alert[];
}
```

## User Stories & Acceptance Criteria

### Customer User Stories

#### Story 1: User Registration
**As a** potential customer  
**I want to** register for Kasi Eats using my phone number  
**So that** I can start ordering food  

**Acceptance Criteria:**
- User can register using phone number + SMS OTP
- User can optionally register with Google/Facebook
- User profile is created in Kinde customer organization
- User receives welcome message in preferred language
- System validates South African phone number format (+27)

#### Story 2: Restaurant Discovery
**As a** customer  
**I want to** find restaurants near my location  
**So that** I can browse available food options  

**Acceptance Criteria:**
- System uses PostGIS to find restaurants within delivery radius
- Results show distance, delivery time, and delivery fee
- User can filter by cuisine type, rating, delivery fee
- Search works with restaurant name, cuisine, or food items
- Results are paginated for performance

#### Story 3: Place Order
**As a** customer  
**I want to** place an order and pay for it  
**So that** I can get food delivered  

**Acceptance Criteria:**
- User can add items to cart with special instructions
- System calculates accurate total with fees and taxes
- User can apply promo codes
- Payment works with PayFast, Peach Payments, or cash
- Order confirmation sent via SMS and push notification

#### Story 4: Track Order
**As a** customer  
**I want to** track my order in real-time  
**So that** I know when to expect delivery  

**Acceptance Criteria:**
- Real-time status updates via WebSocket
- Map shows driver location when order is picked up
- Accurate estimated delivery time updates
- SMS notifications for major status changes
- Customer can contact driver/restaurant via app

### Restaurant User Stories

#### Story 5: Restaurant Onboarding
**As a** restaurant owner  
**I want to** register my restaurant on Kasi Eats  
**So that** I can start receiving orders  

**Acceptance Criteria:**
- Restaurant can apply via web form
- Admin reviews and approves applications
- Restaurant owner receives Kinde organization invitation
- Restaurant can set up menu, hours, and delivery settings
- Integration with restaurant's existing systems (future)

#### Story 6: Menu Management
**As a** restaurant manager  
**I want to** manage my menu items and availability  
**So that** customers see accurate information  

**Acceptance Criteria:**
- Easy-to-use menu management interface
- Bulk upload/edit capabilities
- Real-time availability updates
- Category and item ordering
- Image upload for menu items

#### Story 7: Order Processing
**As a** restaurant staff member  
**I want to** receive and process orders efficiently  
**So that** I can serve customers quickly  

**Acceptance Criteria:**
- Real-time order notifications (sound + visual)
- Clear order display with special instructions
- One-click accept/reject functionality
- Automatic prep time estimation
- Order status updates to customers

### Driver User Stories

#### Story 8: Driver Onboarding
**As a** potential driver  
**I want to** register and get verified quickly  
**So that** I can start earning money  

**Acceptance Criteria:**
- Simple registration via phone number
- Document upload for verification
- Clear verification status tracking
- Training materials in local languages
- Background check integration

#### Story 9: Accept Deliveries
**As a** driver  
**I want to** see and accept delivery requests  
**So that** I can earn money  

**Acceptance Criteria:**
- Location-based delivery requests
- Clear delivery information (distance, payment)
- Auto-assignment for fleet drivers
- Ability to decline requests
- Earnings calculator

#### Story 10: what3words Navigation for Township Deliveries
**As a** driver  
**I want to** navigate to what3words addresses in townships  
**So that** I can find exact delivery locations without getting lost  

**Acceptance Criteria:**
- Driver app displays what3words address prominently 
- Integration with Google Maps using what3words coordinates
- Offline what3words lookup capability for poor connectivity areas
- Visual confirmation when arriving at correct 3m x 3m square
- Ability to update/correct location if customer not found
- Driver can provide feedback on location accuracy

#### Story 11: Navigation & Delivery
**As a** driver  
**I want to** navigate to pickup and delivery locations  
**So that** I can complete deliveries efficiently  

**Acceptance Criteria:**
- Integrated Google Maps navigation
- Optimized route suggestions
- Contact customer/restaurant functionality
- Proof of delivery (photo/signature)
- Automatic status updates

## Technical Implementation Requirements

### Development Environment Setup

#### Prerequisites
```bash
# Required software
- Node.js 18+
- Docker & Docker Compose
- Git
- VS Code or similar IDE

# Development dependencies
npm install -g @prisma/cli
npm install -g typescript
npm install -g react-native-cli
```

#### Local Setup
```bash
# 1. Clone repository
git clone https://github.com/kasi-eats/api.git
cd kasi-eats-api

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# 4. Start Docker services
docker-compose up -d

# 5. Run database migrations
npx prisma migrate dev

# 6. Seed development data
npm run seed

# 7. Start development server
npm run dev
```

### Docker Configuration

#### docker-compose.yml
```yaml
version: '3.8'

services:
  postgres:
    image: postgis/postgis:15-3.3
    container_name: kasi_eats_db
    environment:
      POSTGRES_DB: kasi_eats
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./database/init:/docker-entrypoint-initdb.d
    networks:
      - kasi_eats_network

  redis:
    image: redis:7-alpine
    container_name: kasi_eats_redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    networks:
      - kasi_eats_network
    command: redis-server --appendonly yes

  # Development tools (only in dev profile)
  pgadmin:
    image: dpage/pgadmin4:latest
    container_name: kasi_eats_pgadmin
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@kasieats.co.za
      PGADMIN_DEFAULT_PASSWORD: ${PGADMIN_PASSWORD}
    ports:
      - "8080:80"
    networks:
      - kasi_eats_network
    depends_on:
      - postgres
    profiles: ["dev"]

volumes:
  postgres_data:
  redis_data:

networks:
  kasi_eats_network:
    driver: bridge
```

### Environment Variables
```bash
# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/kasi_eats
REDIS_URL=redis://localhost:6379

# Kinde Authentication
KINDE_DOMAIN=https://kasi-eats.kinde.com
KINDE_CLIENT_ID=your_client_id
KINDE_CLIENT_SECRET=your_client_secret
KINDE_M2M_CLIENT_ID=your_m2m_client_id
KINDE_M2M_CLIENT_SECRET=your_m2m_client_secret

# JWT
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRY=7d

# Google Maps
GOOGLE_MAPS_API_KEY=your_google_maps_key

# Payment Providers
PAYFAST_MERCHANT_ID=your_payfast_merchant_id
PAYFAST_MERCHANT_KEY=your_payfast_merchant_key
PAYFAST_PASSPHRASE=your_payfast_passphrase
PAYFAST_SANDBOX=true

PEACH_ENTITY_ID=your_peach_entity_id
PEACH_ACCESS_TOKEN=your_peach_access_token
PEACH_SANDBOX=true

# SMS Provider (for South Africa)
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=your_twilio_number

# File Storage
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_BUCKET_NAME=kasi-eats-assets
AWS_REGION=af-south-1

# App Configuration
NODE_ENV=development
PORT=3000
API_BASE_URL=http://localhost:3000
WEB_BASE_URL=http://localhost:3001

# Monitoring
SENTRY_DSN=your_sentry_dsn

# Real-time
SOCKET_IO_ORIGINS=http://localhost:3001,https://app.kasieats.co.za
```

### API Response Standards

#### Success Response
```typescript
interface ApiResponse<T> {
  success: true;
  data: T;
  message?: string;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    hasMore?: boolean;
  };
}
```

#### Error Response
```typescript
interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  requestId: string;
}
```

#### Common Error Codes
```typescript
const ERROR_CODES = {
  // Authentication
  AUTH_REQUIRED: 'AUTH_REQUIRED',
  AUTH_INVALID: 'AUTH_INVALID',
  AUTH_EXPIRED: 'AUTH_EXPIRED',
  
  // Authorization
  PERMISSION_DENIED: 'PERMISSION_DENIED',
  ORGANIZATION_REQUIRED: 'ORGANIZATION_REQUIRED',
  
  // Validation
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  INVALID_INPUT: 'INVALID_INPUT',
  
  // Business Logic
  RESTAURANT_NOT_OPEN: 'RESTAURANT_NOT_OPEN',
  DELIVERY_UNAVAILABLE: 'DELIVERY_UNAVAILABLE',
  MENU_ITEM_UNAVAILABLE: 'MENU_ITEM_UNAVAILABLE',
  MINIMUM_ORDER_NOT_MET: 'MINIMUM_ORDER_NOT_MET',
  
  // System
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED'
} as const;
```

## Localization Requirements

### Supported Languages
- **English (en)**: Primary language
- **Afrikaans (af)**: Western Cape, rural areas
- **Zulu (zu)**: KwaZulu-Natal, Gauteng
- **Xhosa (xh)**: Eastern Cape, Western Cape

### Localization Strategy
```typescript
// Language detection priority
1. User preference (stored in profile)
2. Phone locale setting
3. Geographic location
4. Default to English

// Key areas for localization
- All UI text and messages
- SMS notifications
- Email communications
- Error messages
- Push notifications
- Voice navigation (future)
```

### Currency & Regional Settings
```typescript
const REGIONAL_SETTINGS = {
  currency: 'ZAR',
  currencySymbol: 'R',
  locale: 'en-ZA',
  timezone: 'Africa/Johannesburg',
  phoneFormat: '+27 XX XXX XXXX',
  addressFormat: 'SA',
  dateFormat: 'DD/MM/YYYY',
  timeFormat: '24h'
};
```

## Performance Requirements

### Response Time Targets
- **API responses**: < 200ms (95th percentile)
- **Database queries**: < 100ms (95th percentile)
- **Real-time updates**: < 500ms delivery
- **Mobile app launch**: < 3 seconds cold start
- **Search results**: < 1 second

### Scalability Targets
- **Concurrent users**: 10,000+
- **Orders per minute**: 1,000+
- **Database connections**: 100+
- **WebSocket connections**: 5,000+

### Availability Requirements
- **Uptime**: 99.9% (8.76 hours downtime/year)
- **Planned maintenance**: < 4 hours/month
- **Disaster recovery**: < 4 hours RTO, < 1 hour RPO

## Security Requirements

### Data Protection
- **Encryption at rest**: PostgreSQL + file storage
- **Encryption in transit**: TLS 1.3 for all communications
- **PII handling**: POPIA compliance for South African data
- **Payment security**: PCI DSS compliance
- **API security**: Rate limiting, input validation, SQL injection prevention

### Authentication & Authorization
- **Multi-factor authentication**: Required for admin users
- **Session management**: Secure JWT with refresh tokens
- **Organization isolation**: Strict data separation
- **Audit logging**: All admin actions logged

## Testing Requirements

### Test Coverage Targets
- **Unit tests**: > 80% code coverage
- **Integration tests**: All API endpoints
- **E2E tests**: Critical user journeys
- **Performance tests**: Load and stress testing
- **Security tests**: OWASP Top 10 vulnerabilities

### Test Data
```typescript
// Test restaurant data for different SA cities
const TEST_RESTAURANTS = {
  stellenbosch: {
    name: "Boerewors & Brew",
    cuisine: ["south_african", "braai"],
    location: { lat: -33.9321, lng: 18.8602 }
  },
  george: {
    name: "Garden Route Grill", 
    cuisine: ["steakhouse", "seafood"],
    location: { lat: -33.9628, lng: 22.4619 }
  },
  // Add more test data for different regions
};
```

## Deployment Requirements

### Production Environment
- **Cloud Provider**: AWS Cape Town or Azure South Africa
- **Container Orchestration**: Kubernetes or Docker Swarm
- **Database**: Managed PostgreSQL with read replicas
- **Load Balancer**: Application Load Balancer with SSL termination
- **CDN**: CloudFlare for static assets and images
- **Monitoring**: Prometheus + Grafana, Sentry for errors

### CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run test:unit
      - run: npm run test:integration
      - run: npm run lint
      - run: npm run type-check

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: docker/build-push-action@v3
        with:
          push: true
          tags: kasieats/api:${{ github.sha }}

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: production
    steps:
      - name: Deploy to AWS
        run: |
          # Deploy to production environment
          kubectl set image deployment/api api=kasieats/api:${{ github.sha }}
```

This PRD provides comprehensive technical specifications for building Kasi Eats as a competitive food delivery platform for the South African market, with clear implementation guidance for development teams and coding agents.