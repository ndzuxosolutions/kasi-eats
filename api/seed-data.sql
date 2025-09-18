-- Kasi Eats Sample Data Seed Script
-- This script populates the database with sample South African restaurant data

-- Insert sample user (restaurant owner)
INSERT INTO users (id, kinde_id, email, first_name, last_name, phone, created_at, updated_at)
VALUES (
    'user-mama-001',
    'kinde_01J8XGSZZZ123',
    'mama@kasieats.co.za',
    'Mama',
    'Nkomo',
    '+27123456789',
    NOW(),
    NOW()
) ON CONFLICT (email) DO NOTHING;

-- Insert sample restaurant
INSERT INTO restaurants (
    id, kinde_org_id, owner_id, name, description, phone, email, address, city, province,
    postal_code, country, latitude, longitude, delivery_radius, is_accepting_orders,
    is_verified, average_rating, total_reviews, commission_rate, created_at, updated_at
) VALUES (
    'rest-mama-001',
    'org_mama_kitchen',
    'user-mama-001',
    'Mama''s Kitchen',
    'Authentic South African traditional food with a modern twist',
    '+27123456789',
    'orders@mamaskitchen.co.za',
    '123 Vilakazi Street',
    'Soweto',
    'Gauteng',
    '1809',
    'ZA',
    -26.2368,
    27.8953,
    15,
    true,
    true,
    4.7,
    234,
    0.15,
    NOW(),
    NOW()
) ON CONFLICT (kinde_org_id) DO NOTHING;

-- Insert menu categories
INSERT INTO menu_categories (id, restaurant_id, name, description, display_order, is_available, created_at, updated_at)
VALUES
    ('cat-traditionals', 'rest-mama-001', 'Traditional Dishes', 'Authentic South African traditional meals', 1, true, NOW(), NOW()),
    ('cat-curries', 'rest-mama-001', 'Curries', 'Spicy and flavorful curry dishes', 2, true, NOW(), NOW()),
    ('cat-snacks', 'rest-mama-001', 'Snacks & Light Meals', 'Quick bites and light meals', 3, true, NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Insert menu items
INSERT INTO menu_items (
    id, restaurant_id, category_id, name, description, price, is_available,
    preparation_time, dietary_tags, average_rating, total_reviews, created_at, updated_at
) VALUES
    (
        'item-beef-stew',
        'rest-mama-001',
        'cat-traditionals',
        'Beef Stew with Pap',
        'Tender beef stew served with traditional pap and morogo',
        65.00,
        true,
        25,
        ARRAY['halal'],
        4.8,
        45,
        NOW(),
        NOW()
    ),
    (
        'item-chicken-curry',
        'rest-mama-001',
        'cat-curries',
        'Chicken Curry with Rice',
        'Spicy chicken curry with aromatic rice and sambals',
        58.00,
        true,
        20,
        ARRAY['halal'],
        4.6,
        38,
        NOW(),
        NOW()
    ),
    (
        'item-vetkoek-mince',
        'rest-mama-001',
        'cat-snacks',
        'Vetkoek with Mince',
        'Traditional fried bread filled with spiced mince',
        25.00,
        true,
        15,
        ARRAY[]::text[],
        4.5,
        32,
        NOW(),
        NOW()
    ),
    (
        'item-bunny-chow',
        'rest-mama-001',
        'cat-curries',
        'Bunny Chow (Mutton)',
        'Durban-style curry served in a hollowed-out bread loaf',
        75.00,
        true,
        30,
        ARRAY['halal'],
        4.9,
        87,
        NOW(),
        NOW()
    ),
    (
        'item-mageu',
        'rest-mama-001',
        'cat-snacks',
        'Traditional Mageu',
        'Fermented maize drink - refreshing and nutritious',
        15.00,
        true,
        5,
        ARRAY['vegetarian'],
        4.3,
        67,
        NOW(),
        NOW()
    )
ON CONFLICT (id) DO NOTHING;

-- Insert sample customer
INSERT INTO users (id, kinde_id, email, first_name, last_name, phone, created_at, updated_at)
VALUES (
    'user-thabo-001',
    'kinde_customer_001',
    'thabo@example.com',
    'Thabo',
    'Mthembu',
    '+27987654321',
    NOW(),
    NOW()
) ON CONFLICT (email) DO NOTHING;

-- Insert customer profile
INSERT INTO customer_profiles (id, user_id, preferred_language, created_at, updated_at)
VALUES (
    'customer-thabo-001',
    'user-thabo-001',
    'en',
    NOW(),
    NOW()
) ON CONFLICT (user_id) DO NOTHING;

-- Insert customer address
INSERT INTO customer_addresses (
    id, customer_id, label, address, city, province, postal_code, country,
    what3words, w3w_lat, w3w_lng, w3w_language, latitude, longitude,
    is_default, delivery_instructions, created_at, updated_at
) VALUES (
    'addr-thabo-001',
    'customer-thabo-001',
    'Home',
    '456 Mandela Street',
    'Soweto',
    'Gauteng',
    '1809',
    'ZA',
    'plans.backer.toned',
    -26.2368,
    27.8953,
    'en',
    -26.2368,
    27.8953,
    true,
    'Blue gate, second house from the corner',
    NOW(),
    NOW()
) ON CONFLICT (id) DO NOTHING;

-- Insert sample orders
INSERT INTO orders (
    id, order_number, customer_id, restaurant_id, address_id, status,
    subtotal, delivery_fee, tax_amount, total, payment_method, payment_status,
    special_instructions, estimated_delivery_time, delivered_at, created_at, updated_at
) VALUES
    (
        'order-001',
        'KE-2024-001',
        'customer-thabo-001',
        'rest-mama-001',
        'addr-thabo-001',
        'DELIVERED',
        125.00,
        25.00,
        22.50,
        172.50,
        'card',
        'PENDING',
        'Please ring the bell twice',
        '2025-09-15 19:30:00+00',
        '2025-09-15 19:25:00+00',
        '2025-09-15 18:30:00+00',
        NOW()
    ),
    (
        'order-002',
        'KE-2024-002',
        'customer-thabo-001',
        'rest-mama-001',
        'addr-thabo-001',
        'PREPARING',
        90.00,
        25.00,
        17.25,
        132.25,
        'card',
        'PENDING',
        NULL,
        NULL,
        NULL,
        '2025-09-16 12:00:00+00',
        NOW()
    ),
    (
        'order-003',
        'KE-2024-003',
        'customer-thabo-001',
        'rest-mama-001',
        'addr-thabo-001',
        'DELIVERED',
        156.00,
        25.00,
        27.15,
        208.15,
        'cash',
        'PENDING',
        'Extra spicy curry please',
        '2025-09-14 20:00:00+00',
        '2025-09-14 19:55:00+00',
        '2025-09-14 19:00:00+00',
        NOW()
    )
ON CONFLICT (order_number) DO NOTHING;

-- Insert order items
INSERT INTO order_items (
    id, order_id, menu_item_id, quantity, unit_price, total_price,
    special_requests, created_at
) VALUES
    ('oi-001', 'order-001', 'item-beef-stew', 1, 65.00, 65.00, NULL, NOW()),
    ('oi-002', 'order-001', 'item-bunny-chow', 1, 75.00, 75.00, 'Extra spicy please', NOW()),
    ('oi-003', 'order-002', 'item-chicken-curry', 1, 58.00, 58.00, NULL, NOW()),
    ('oi-004', 'order-002', 'item-vetkoek-mince', 2, 25.00, 50.00, NULL, NOW()),
    ('oi-005', 'order-003', 'item-bunny-chow', 2, 75.00, 150.00, 'Extra spicy please', NOW()),
    ('oi-006', 'order-003', 'item-mageu', 1, 15.00, 15.00, NULL, NOW())
ON CONFLICT (id) DO NOTHING;

-- Insert sample reviews
INSERT INTO reviews (
    id, customer_id, restaurant_id, order_id, rating, comment, created_at, updated_at
) VALUES
    (
        'review-001',
        'customer-thabo-001',
        'rest-mama-001',
        'order-001',
        5,
        'Amazing bunny chow! Authentic Durban taste. Fast delivery to my what3words address.',
        '2025-09-15 20:00:00+00',
        NOW()
    ),
    (
        'review-002',
        'customer-thabo-001',
        'rest-mama-001',
        'order-003',
        5,
        'Best beef stew in Soweto! The pap was perfectly cooked.',
        '2025-09-14 18:30:00+00',
        NOW()
    )
ON CONFLICT (id) DO NOTHING;

-- Add more sample orders for better metrics (last 30 days)
INSERT INTO orders (
    id, order_number, customer_id, restaurant_id, address_id, status,
    subtotal, delivery_fee, tax_amount, total, payment_method, payment_status,
    delivered_at, created_at, updated_at
) VALUES
    ('order-004', 'KE-2024-004', 'customer-thabo-001', 'rest-mama-001', 'addr-thabo-001', 'DELIVERED', 89.00, 25.00, 17.10, 131.10, 'card', 'PENDING', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day', NOW()),
    ('order-005', 'KE-2024-005', 'customer-thabo-001', 'rest-mama-001', 'addr-thabo-001', 'DELIVERED', 134.00, 25.00, 23.85, 182.85, 'cash', 'PENDING', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days', NOW()),
    ('order-006', 'KE-2024-006', 'customer-thabo-001', 'rest-mama-001', 'addr-thabo-001', 'DELIVERED', 78.00, 25.00, 15.45, 118.45, 'card', 'PENDING', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days', NOW()),
    ('order-007', 'KE-2024-007', 'customer-thabo-001', 'rest-mama-001', 'addr-thabo-001', 'DELIVERED', 156.00, 25.00, 27.15, 208.15, 'card', 'PENDING', NOW() - INTERVAL '4 days', NOW() - INTERVAL '4 days', NOW()),
    ('order-008', 'KE-2024-008', 'customer-thabo-001', 'rest-mama-001', 'addr-thabo-001', 'DELIVERED', 203.00, 25.00, 34.20, 262.20, 'cash', 'PENDING', NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days', NOW())
ON CONFLICT (order_number) DO NOTHING;

-- Add corresponding order items for the additional orders
INSERT INTO order_items (id, order_id, menu_item_id, quantity, unit_price, total_price, created_at) VALUES
    ('oi-007', 'order-004', 'item-chicken-curry', 1, 58.00, 58.00, NOW()),
    ('oi-008', 'order-004', 'item-mageu', 2, 15.00, 30.00, NOW()),
    ('oi-009', 'order-005', 'item-beef-stew', 2, 65.00, 130.00, NOW()),
    ('oi-010', 'order-006', 'item-vetkoek-mince', 3, 25.00, 75.00, NOW()),
    ('oi-011', 'order-007', 'item-bunny-chow', 2, 75.00, 150.00, NOW()),
    ('oi-012', 'order-008', 'item-beef-stew', 1, 65.00, 65.00, NOW()),
    ('oi-013', 'order-008', 'item-chicken-curry', 1, 58.00, 58.00, NOW()),
    ('oi-014', 'order-008', 'item-bunny-chow', 1, 75.00, 75.00, NOW())
ON CONFLICT (id) DO NOTHING;

-- Update restaurant metrics based on the seeded data
UPDATE restaurants
SET
    total_orders = (SELECT COUNT(*) FROM orders WHERE restaurant_id = 'rest-mama-001'),
    updated_at = NOW()
WHERE id = 'rest-mama-001';

COMMIT;

-- Show summary of seeded data
SELECT 'Seeding completed!' as status;
SELECT 'Users created: ' || COUNT(*) FROM users;
SELECT 'Restaurants created: ' || COUNT(*) FROM restaurants;
SELECT 'Menu items created: ' || COUNT(*) FROM menu_items WHERE restaurant_id = 'rest-mama-001';
SELECT 'Orders created: ' || COUNT(*) FROM orders WHERE restaurant_id = 'rest-mama-001';
SELECT 'Reviews created: ' || COUNT(*) FROM reviews WHERE restaurant_id = 'rest-mama-001';