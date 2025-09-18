-- Create enum types for the Kasi Eats application

-- User roles
CREATE TYPE user_role AS ENUM (
    'customer', 
    'restaurant_owner', 
    'restaurant_staff', 
    'driver', 
    'admin', 
    'support'
);

-- Order status types
CREATE TYPE order_status AS ENUM (
    'pending', 
    'accepted', 
    'preparing', 
    'ready', 
    'picked_up', 
    'delivered', 
    'cancelled'
);

-- Payment status types
CREATE TYPE payment_status AS ENUM (
    'pending', 
    'paid', 
    'failed', 
    'refunded', 
    'partial_refund'
);

-- Payment methods
CREATE TYPE payment_method AS ENUM (
    'cash', 
    'card', 
    'payfast', 
    'peach', 
    'bank_transfer', 
    'mobile_money'
);

-- Vehicle types for drivers
CREATE TYPE vehicle_type AS ENUM (
    'car', 
    'motorbike', 
    'bicycle', 
    'scooter', 
    'bakkie'
);

-- Verification status for drivers
CREATE TYPE verification_status AS ENUM (
    'pending', 
    'under_review', 
    'approved', 
    'rejected', 
    'expired'
);

-- Discount types for promotions
CREATE TYPE discount_type AS ENUM (
    'percentage', 
    'fixed_amount', 
    'free_delivery'
);

-- Promotion targets
CREATE TYPE promotion_target AS ENUM (
    'all', 
    'new_customers', 
    'specific_customers', 
    'specific_restaurants'
);

-- Support ticket categories
CREATE TYPE support_category AS ENUM (
    'order_issue', 
    'payment_problem', 
    'delivery_problem', 
    'account_issue', 
    'restaurant_issue', 
    'driver_issue', 
    'technical_issue', 
    'general_inquiry'
);

-- Support priorities
CREATE TYPE support_priority AS ENUM (
    'low', 
    'medium', 
    'high', 
    'urgent'
);

-- Support status
CREATE TYPE support_status AS ENUM (
    'open', 
    'in_progress', 
    'waiting_customer', 
    'waiting_internal', 
    'resolved', 
    'closed'
);

-- Address source types
CREATE TYPE address_source_type AS ENUM (
    'user_input', 
    'what3words_api', 
    'google_maps', 
    'driver_correction', 
    'customer_verification'
);

-- Delivery difficulty
CREATE TYPE delivery_difficulty AS ENUM (
    'easy', 
    'normal', 
    'challenging', 
    'requires_guide'
);

-- Service levels
CREATE TYPE service_level AS ENUM (
    'standard', 
    'premium', 
    'restricted'
);