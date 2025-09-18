// Restaurant Manager Types

// Analytics Types
export const AnalyticsMetricType = {
  REVENUE: 'revenue',
  ORDERS: 'orders',
  CUSTOMERS: 'customers',
  AVERAGE_ORDER_VALUE: 'average_order_value',
  DELIVERY_SUCCESS_RATE: 'delivery_success_rate'
};

export const TimePeriod = {
  TODAY: 'today',
  YESTERDAY: 'yesterday',
  LAST_7_DAYS: 'last_7_days',
  LAST_30_DAYS: 'last_30_days',
  LAST_3_MONTHS: 'last_3_months',
  LAST_YEAR: 'last_year'
};

// Menu Types
export const MenuItemStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  OUT_OF_STOCK: 'out_of_stock',
  SCHEDULED: 'scheduled'
};

export const MenuCategory = {
  APPETIZERS: 'appetizers',
  MAINS: 'mains',
  SIDES: 'sides',
  DESSERTS: 'desserts',
  BEVERAGES: 'beverages',
  SPECIALS: 'specials',
  BRAAI: 'braai',
  TRADITIONAL: 'traditional'
};

// Campaign Types
export const CampaignStatus = {
  DRAFT: 'draft',
  ACTIVE: 'active',
  PAUSED: 'paused',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

export const CampaignType = {
  DISCOUNT: 'discount',
  FREE_DELIVERY: 'free_delivery',
  BUY_ONE_GET_ONE: 'buy_one_get_one',
  MINIMUM_ORDER: 'minimum_order',
  NEW_CUSTOMER: 'new_customer'
};

// Customer Types
export const CustomerSegment = {
  NEW_CUSTOMERS: 'new_customers',
  LOYAL_CUSTOMERS: 'loyal_customers',
  HIGH_VALUE: 'high_value',
  AT_RISK: 'at_risk',
  TOWNSHIP_CUSTOMERS: 'township_customers',
  SUBURBAN_CUSTOMERS: 'suburban_customers'
};

// Order Types
export const OrderStatus = {
  NEW: 'new',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY: 'ready',
  PICKED_UP: 'picked_up',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
};

export const PaymentMethod = {
  CASH: 'cash',
  CARD: 'card',
  PAYFAST: 'payfast',
  PEACH: 'peach',
  MOBILE_MONEY: 'mobile_money'
};