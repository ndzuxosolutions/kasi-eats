// Core types for the Kasi Eats Restaurant Dashboard

export interface User {
  id: string;
  kindeId: string;
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  preferredLanguage: string;
  role: UserRole;
  isActive: boolean;
  emailVerifiedAt?: Date;
  phoneVerifiedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = 'customer' | 'restaurant_owner' | 'restaurant_staff' | 'driver' | 'admin' | 'support';

export interface Restaurant {
  id: string;
  kindeOrgId: string;
  name: string;
  slug: string;
  description?: string;
  cuisineTypes: string[];
  logoUrl?: string;
  bannerUrl?: string;
  location: {
    lat: number;
    lng: number;
  };
  address: string;
  city: string;
  province: string;
  postalCode?: string;
  deliveryRadius: number; // meters
  phone?: string;
  email?: string;
  whatsappNumber?: string;
  businessRegistration?: string;
  taxNumber?: string;
  bankDetails?: any;
  commissionRate: number;
  deliveryFee: number;
  minimumOrderAmount: number;
  averagePrepTime: number; // minutes
  isActive: boolean;
  isVerified: boolean;
  isFeatured: boolean;
  rating: number;
  totalReviews: number;
  operatingHours: OperatingHours;
  halalCertified: boolean;
  kosherCertified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface OperatingHours {
  monday: DaySchedule;
  tuesday: DaySchedule;
  wednesday: DaySchedule;
  thursday: DaySchedule;
  friday: DaySchedule;
  saturday: DaySchedule;
  sunday: DaySchedule;
}

export interface DaySchedule {
  isOpen: boolean;
  openTime?: string; // HH:mm format
  closeTime?: string; // HH:mm format
  breaks?: Array<{
    startTime: string;
    endTime: string;
  }>;
}

export interface MenuCategory {
  id: string;
  restaurantId: string;
  name: string;
  description?: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  categoryId?: string;
  name: string;
  description?: string;
  price: number; // in cents
  discountedPrice?: number; // in cents
  imageUrl?: string;
  prepTime: number; // minutes
  calories?: number;
  isAvailable: boolean;
  isVegetarian: boolean;
  isVegan: boolean;
  isHalal: boolean;
  allergens: string[];
  spiceLevel?: number; // 0-5
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  restaurantId: string;
  driverId?: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  deliveryAddress: string;
  deliveryLocation: {
    lat: number;
    lng: number;
  };
  deliveryInstructions?: string;
  restaurantLocation: {
    lat: number;
    lng: number;
  };
  customerPhone?: string;
  customerName?: string;
  subtotal: number; // cents
  deliveryFee: number; // cents
  serviceFee: number; // cents
  discountAmount: number; // cents
  totalAmount: number; // cents
  commissionAmount?: number; // cents
  driverFee?: number; // cents
  placedAt: Date;
  acceptedAt?: Date;
  readyAt?: Date;
  pickedUpAt?: Date;
  deliveredAt?: Date;
  cancelledAt?: Date;
  estimatedPrepTime?: number; // minutes
  estimatedDeliveryTime?: number; // minutes
  specialInstructions?: string;
  restaurantNotes?: string;
  driverNotes?: string;
  cancellationReason?: string;
  customerRating?: number; // 1-5
  customerReview?: string;
  restaurantRating?: number; // 1-5
  driverRating?: number; // 1-5
  createdAt: Date;
  updatedAt: Date;
  items: OrderItem[];
}

export interface OrderItem {
  id: string;
  orderId: string;
  menuItemId: string;
  quantity: number;
  unitPrice: number; // cents
  totalPrice: number; // cents
  specialInstructions?: string;
  menuItem?: MenuItem;
  createdAt: Date;
}

export type OrderStatus = 'pending' | 'accepted' | 'preparing' | 'ready' | 'picked_up' | 'delivered' | 'cancelled';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded' | 'partial_refund';
export type PaymentMethod = 'cash' | 'card' | 'payfast' | 'peach' | 'bank_transfer' | 'mobile_money';

export interface RestaurantAnalytics {
  totalOrders: number;
  totalRevenue: number; // cents
  averageOrderValue: number; // cents
  popularItems: MenuItem[];
  busyHours: Array<{
    hour: number;
    orderCount: number;
  }>;
  customerRatings: {
    average: number;
    distribution: Record<number, number>;
  };
}

// API Response types
export interface ApiResponse<T> {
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

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  requestId: string;
}

// Component props types
export interface LoadingState {
  isLoading: boolean;
  error?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface SortParams {
  field: string;
  direction: 'asc' | 'desc';
}