// Mock data for Restaurant Manager based on Uber Eats Manager patterns

import { AnalyticsMetricType, MenuItemStatus, CampaignStatus, CustomerSegment, PaymentMethod } from '../types';

// Analytics Mock Data
export const mockAnalyticsData = {
  overview: {
    totalRevenue: 125430.50,
    totalOrders: 1247,
    averageOrderValue: 100.58,
    totalCustomers: 892,
    deliverySuccessRate: 94.2,
    period: 'last_30_days'
  },
  revenueChart: [
    { date: '2025-08-15', revenue: 3420.50, orders: 34 },
    { date: '2025-08-16', revenue: 4100.25, orders: 41 },
    { date: '2025-08-17', revenue: 3890.75, orders: 39 },
    { date: '2025-08-18', revenue: 4250.00, orders: 43 },
    { date: '2025-08-19', revenue: 3950.25, orders: 40 },
    { date: '2025-08-20', revenue: 4680.50, orders: 47 },
    { date: '2025-08-21', revenue: 5120.75, orders: 52 },
    { date: '2025-09-01', revenue: 4890.25, orders: 49 },
    { date: '2025-09-02', revenue: 5250.00, orders: 53 },
    { date: '2025-09-03', revenue: 4750.50, orders: 48 },
    { date: '2025-09-04', revenue: 5680.25, orders: 57 },
    { date: '2025-09-05', revenue: 6100.75, orders: 61 },
    { date: '2025-09-06', revenue: 5890.50, orders: 59 },
    { date: '2025-09-07', revenue: 6450.25, orders: 65 }
  ],
  ordersByHour: [
    { hour: '06:00', orders: 12 },
    { hour: '07:00', orders: 28 },
    { hour: '08:00', orders: 45 },
    { hour: '09:00', orders: 38 },
    { hour: '10:00', orders: 32 },
    { hour: '11:00', orders: 52 },
    { hour: '12:00', orders: 89 },
    { hour: '13:00', orders: 76 },
    { hour: '14:00', orders: 54 },
    { hour: '15:00', orders: 43 },
    { hour: '16:00', orders: 38 },
    { hour: '17:00', orders: 67 },
    { hour: '18:00', orders: 95 },
    { hour: '19:00', orders: 112 },
    { hour: '20:00', orders: 87 },
    { hour: '21:00', orders: 65 },
    { hour: '22:00', orders: 34 },
    { hour: '23:00', orders: 18 }
  ],
  topDeliveryAreas: [
    { area: 'Soweto', what3words: 'plans.backer.toned', orders: 234, revenue: 23450.50, successRate: 96.2 },
    { area: 'Alexandra', what3words: 'fresh.music.tiger', orders: 189, revenue: 18920.25, successRate: 93.8 },
    { area: 'Sandton', what3words: 'logic.dates.boat', orders: 167, revenue: 19850.75, successRate: 98.1 },
    { area: 'Rosebank', what3words: 'winter.solar.shark', orders: 145, revenue: 17200.00, successRate: 97.3 },
    { area: 'Braamfontein', what3words: 'royal.chess.lion', orders: 132, revenue: 15680.25, successRate: 94.7 }
  ]
};

// Menu Management Mock Data
export const mockMenuData = {
  items: [
    {
      id: 'KE-MENU-001',
      name: 'Boerewors Roll with Chips',
      category: 'mains',
      price: 85.00,
      description: 'Traditional South African boerewors sausage in a fresh roll with golden chips',
      status: MenuItemStatus.ACTIVE,
      image: '/images/boerewors-roll.jpg',
      ingredients: ['Boerewors', 'Fresh roll', 'Chips', 'Tomato sauce', 'Mustard'],
      allergens: ['Gluten'],
      ordersLast30Days: 189,
      revenueLast30Days: 16065.00,
      rating: 4.7,
      preparationTime: 15,
      isHalal: false,
      isVegetarian: false
    },
    {
      id: 'KE-MENU-002',
      name: 'Bunny Chow - Chicken Curry',
      category: 'traditional',
      price: 120.00,
      description: 'Durban\'s famous bunny chow with spicy chicken curry in a quarter loaf',
      status: MenuItemStatus.ACTIVE,
      image: '/images/bunny-chow.jpg',
      ingredients: ['Quarter loaf bread', 'Chicken curry', 'Potato', 'Spices', 'Coriander'],
      allergens: ['Gluten'],
      ordersLast30Days: 156,
      revenueLast30Days: 18720.00,
      rating: 4.8,
      preparationTime: 20,
      isHalal: true,
      isVegetarian: false
    },
    {
      id: 'KE-MENU-003',
      name: 'Pap and Wors',
      category: 'traditional',
      price: 95.00,
      description: 'Traditional maize meal with grilled boerewors and tomato relish',
      status: MenuItemStatus.ACTIVE,
      image: '/images/pap-wors.jpg',
      ingredients: ['Maize meal', 'Boerewors', 'Tomato relish', 'Onions'],
      allergens: [],
      ordersLast30Days: 134,
      revenueLast30Days: 12730.00,
      rating: 4.5,
      preparationTime: 18,
      isHalal: false,
      isVegetarian: false
    },
    {
      id: 'KE-MENU-004',
      name: 'Gatsby - Chicken',
      category: 'mains',
      price: 140.00,
      description: 'Cape Town\'s legendary gatsby with chicken, chips, and salad in a long roll',
      status: MenuItemStatus.ACTIVE,
      image: '/images/gatsby.jpg',
      ingredients: ['Long roll', 'Grilled chicken', 'Chips', 'Lettuce', 'Tomato', 'Sauce'],
      allergens: ['Gluten'],
      ordersLast30Days: 98,
      revenueLast30Days: 13720.00,
      rating: 4.6,
      preparationTime: 25,
      isHalal: true,
      isVegetarian: false
    },
    {
      id: 'KE-MENU-005',
      name: 'Vetkoek with Mince',
      category: 'traditional',
      price: 75.00,
      description: 'Deep-fried dough bread filled with spiced mince',
      status: MenuItemStatus.ACTIVE,
      image: '/images/vetkoek.jpg',
      ingredients: ['Vetkoek bread', 'Spiced mince', 'Onions', 'Tomato'],
      allergens: ['Gluten'],
      ordersLast30Days: 87,
      revenueLast30Days: 6525.00,
      rating: 4.4,
      preparationTime: 12,
      isHalal: false,
      isVegetarian: false
    },
    {
      id: 'KE-MENU-006',
      name: 'Mageu (Traditional Drink)',
      category: 'beverages',
      price: 25.00,
      description: 'Traditional fermented maize drink, refreshing and nutritious',
      status: MenuItemStatus.ACTIVE,
      image: '/images/mageu.jpg',
      ingredients: ['Fermented maize', 'Sugar', 'Natural flavoring'],
      allergens: [],
      ordersLast30Days: 201,
      revenueLast30Days: 5025.00,
      rating: 4.2,
      preparationTime: 2,
      isHalal: true,
      isVegetarian: true
    }
  ],
  categories: [
    { id: 'mains', name: 'Main Dishes', itemCount: 8, active: true },
    { id: 'traditional', name: 'Traditional South African', itemCount: 6, active: true },
    { id: 'braai', name: 'Braai Specials', itemCount: 4, active: true },
    { id: 'sides', name: 'Sides & Appetizers', itemCount: 5, active: true },
    { id: 'beverages', name: 'Beverages', itemCount: 3, active: true },
    { id: 'desserts', name: 'Desserts', itemCount: 2, active: true }
  ],
  performance: {
    topPerformers: [
      { itemId: 'KE-MENU-006', name: 'Mageu', orders: 201, revenue: 5025.00, margin: 78.5 },
      { itemId: 'KE-MENU-001', name: 'Boerewors Roll', orders: 189, revenue: 16065.00, margin: 68.2 },
      { itemId: 'KE-MENU-002', name: 'Bunny Chow', orders: 156, revenue: 18720.00, margin: 72.1 }
    ],
    lowPerformers: [
      { itemId: 'KE-MENU-005', name: 'Vetkoek with Mince', orders: 87, revenue: 6525.00, margin: 65.4 },
      { itemId: 'KE-MENU-004', name: 'Gatsby', orders: 98, revenue: 13720.00, margin: 58.9 }
    ]
  }
};

// Campaign Management Mock Data
export const mockCampaignData = {
  activeCampaigns: [
    {
      id: 'KE-CAMP-001',
      name: 'Heritage Day Special',
      type: 'discount',
      discountPercentage: 20,
      status: CampaignStatus.ACTIVE,
      startDate: '2025-09-01',
      endDate: '2025-09-30',
      targetSegment: CustomerSegment.LOYAL_CUSTOMERS,
      totalOrders: 234,
      totalRevenue: 18950.75,
      clickThroughRate: 12.4,
      conversionRate: 8.7,
      roi: 340.2,
      budget: 5000.00,
      spent: 2850.50
    },
    {
      id: 'KE-CAMP-002',
      name: 'Free Delivery Fridays',
      type: 'free_delivery',
      status: CampaignStatus.ACTIVE,
      startDate: '2025-09-01',
      endDate: '2025-12-31',
      targetSegment: CustomerSegment.NEW_CUSTOMERS,
      totalOrders: 189,
      totalRevenue: 15670.25,
      clickThroughRate: 15.8,
      conversionRate: 11.2,
      roi: 285.6,
      budget: 8000.00,
      spent: 4200.75
    }
  ],
  draftCampaigns: [
    {
      id: 'KE-CAMP-003',
      name: 'Braai Day Bonanza',
      type: 'buy_one_get_one',
      status: CampaignStatus.DRAFT,
      plannedStartDate: '2025-09-24',
      plannedEndDate: '2025-09-25',
      targetSegment: CustomerSegment.HIGH_VALUE,
      estimatedBudget: 12000.00
    }
  ],
  campaignPerformance: {
    totalCampaigns: 8,
    activeCampaigns: 2,
    totalROI: 312.9,
    totalSpent: 45680.25,
    totalRevenue: 142950.75,
    avgClickThroughRate: 14.1,
    avgConversionRate: 9.95
  }
};

// Customer Insights Mock Data
export const mockCustomerData = {
  overview: {
    totalCustomers: 2847,
    newCustomersThisMonth: 284,
    returningCustomers: 1623,
    averageLifetimeValue: 485.50,
    churnRate: 12.4,
    satisfactionScore: 4.6
  },
  segments: [
    {
      id: CustomerSegment.LOYAL_CUSTOMERS,
      name: 'Loyal Customers',
      count: 892,
      percentage: 31.3,
      avgOrderValue: 125.50,
      avgOrderFrequency: 2.8,
      lifetimeValue: 650.25,
      description: 'Customers with 10+ orders in the last 6 months'
    },
    {
      id: CustomerSegment.HIGH_VALUE,
      name: 'High Value Customers',
      count: 156,
      percentage: 5.5,
      avgOrderValue: 285.75,
      avgOrderFrequency: 1.4,
      lifetimeValue: 1250.80,
      description: 'Customers with orders above R200 average'
    },
    {
      id: CustomerSegment.NEW_CUSTOMERS,
      name: 'New Customers',
      count: 284,
      percentage: 10.0,
      avgOrderValue: 89.25,
      avgOrderFrequency: 1.2,
      lifetimeValue: 95.50,
      description: 'Customers who joined in the last 30 days'
    },
    {
      id: CustomerSegment.TOWNSHIP_CUSTOMERS,
      name: 'Township Customers',
      count: 1456,
      percentage: 51.1,
      avgOrderValue: 95.80,
      avgOrderFrequency: 2.1,
      lifetimeValue: 425.75,
      description: 'Customers from township areas using what3words'
    },
    {
      id: CustomerSegment.AT_RISK,
      name: 'At Risk Customers',
      count: 189,
      percentage: 6.6,
      avgOrderValue: 110.25,
      avgOrderFrequency: 0.3,
      lifetimeValue: 380.50,
      description: 'Previously active customers who haven\'t ordered in 60+ days'
    }
  ],
  demographics: {
    ageGroups: [
      { range: '18-24', count: 487, percentage: 17.1 },
      { range: '25-34', count: 1023, percentage: 35.9 },
      { range: '35-44', count: 856, percentage: 30.1 },
      { range: '45-54', count: 312, percentage: 11.0 },
      { range: '55+', count: 169, percentage: 5.9 }
    ],
    locations: [
      { area: 'Soweto', count: 678, percentage: 23.8 },
      { area: 'Alexandra', count: 445, percentage: 15.6 },
      { area: 'Sandton', count: 389, percentage: 13.7 },
      { area: 'Rosebank', count: 234, percentage: 8.2 },
      { area: 'Johannesburg CBD', count: 198, percentage: 7.0 },
      { area: 'Other Areas', count: 903, percentage: 31.7 }
    ],
    paymentPreferences: [
      { method: PaymentMethod.CASH, count: 1423, percentage: 50.0 },
      { method: PaymentMethod.PAYFAST, count: 712, percentage: 25.0 },
      { method: PaymentMethod.CARD, count: 456, percentage: 16.0 },
      { method: PaymentMethod.PEACH, count: 198, percentage: 7.0 },
      { method: PaymentMethod.MOBILE_MONEY, count: 58, percentage: 2.0 }
    ]
  },
  feedback: [
    {
      id: 'FB-001',
      customerName: 'Thabo M.',
      rating: 5,
      comment: 'Amazing bunny chow! Authentic Durban taste. Fast delivery to my what3words address.',
      date: '2025-09-14',
      orderValue: 120.00,
      response: null
    },
    {
      id: 'FB-002',
      customerName: 'Nomsa K.',
      rating: 4,
      comment: 'Good food but delivery took longer than expected. The boerewors was perfectly cooked.',
      date: '2025-09-13',
      orderValue: 85.00,
      response: 'Thank you for the feedback! We\'re working on improving our delivery times.'
    },
    {
      id: 'FB-003',
      customerName: 'Sipho D.',
      rating: 5,
      comment: 'Love the mageu! Reminds me of home. Keep up the great traditional options.',
      date: '2025-09-12',
      orderValue: 150.75,
      response: null
    }
  ]
};