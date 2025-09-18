import { PrismaClient, OrderStatus, PaymentStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function seed() {
  console.log('🌱 Starting database seeding...');

  try {
    // Create sample user (restaurant owner)
    const user = await prisma.user.upsert({
      where: { email: 'mama@kasieats.co.za' },
      update: {},
      create: {
        id: 'user-mama-001',
        kindeId: 'kinde_01J8XGSZZZ123',
        email: 'mama@kasieats.co.za',
        firstName: 'Mama',
        lastName: 'Nkomo',
        phone: '+27123456789'
      }
    });

    console.log('✅ User created:', user.email);

    // Create sample restaurant
    const restaurant = await prisma.restaurant.upsert({
      where: { kindeOrgId: 'org_mama_kitchen' },
      update: {},
      create: {
        id: 'rest-mama-001',
        kindeOrgId: 'org_mama_kitchen',
        ownerId: user.id,
        name: "Mama's Kitchen",
        description: 'Authentic South African traditional food with a modern twist',
        phone: '+27123456789',
        email: 'orders@mamaskitchen.co.za',
        address: '123 Vilakazi Street',
        city: 'Soweto',
        province: 'Gauteng',
        postalCode: '1809',
        country: 'ZA',
        latitude: -26.2368,
        longitude: 27.8953,
        cuisineTypes: ['Traditional', 'African', 'Comfort Food'],
        priceRange: '$$',
        deliveryRadius: 15,
        minimumOrder: 50.00,
        deliveryFee: 25.00,
        estimatedDeliveryTime: 45,
        operatingHours: {
          monday: { open: '08:00', close: '22:00', isOpen: true },
          tuesday: { open: '08:00', close: '22:00', isOpen: true },
          wednesday: { open: '08:00', close: '22:00', isOpen: true },
          thursday: { open: '08:00', close: '22:00', isOpen: true },
          friday: { open: '08:00', close: '23:00', isOpen: true },
          saturday: { open: '08:00', close: '23:00', isOpen: true },
          sunday: { open: '09:00', close: '21:00', isOpen: true }
        },
        isActive: true,
        isAcceptingOrders: true,
        averageRating: 4.7,
        totalReviews: 234,
        totalOrders: 847
      }
    });

    console.log('✅ Restaurant created:', restaurant.name);

    // Create menu categories
    const traditionalsCategory = await prisma.menuCategory.upsert({
      where: { id: 'cat-traditionals' },
      update: {},
      create: {
        id: 'cat-traditionals',
        restaurantId: restaurant.id,
        name: 'Traditional Dishes',
        description: 'Authentic South African traditional meals',
        sortOrder: 1,
        isActive: true
      }
    });

    const curriesCategory = await prisma.menuCategory.upsert({
      where: { id: 'cat-curries' },
      update: {},
      create: {
        id: 'cat-curries',
        restaurantId: restaurant.id,
        name: 'Curries',
        description: 'Spicy and flavorful curry dishes',
        sortOrder: 2,
        isActive: true
      }
    });

    const snacksCategory = await prisma.menuCategory.upsert({
      where: { id: 'cat-snacks' },
      update: {},
      create: {
        id: 'cat-snacks',
        restaurantId: restaurant.id,
        name: 'Snacks & Light Meals',
        description: 'Quick bites and light meals',
        sortOrder: 3,
        isActive: true
      }
    });

    console.log('✅ Menu categories created');

    // Create menu items
    const menuItems = [
      {
        id: 'item-beef-stew',
        restaurantId: restaurant.id,
        categoryId: traditionalsCategory.id,
        name: 'Beef Stew with Pap',
        description: 'Tender beef stew served with traditional pap and morogo',
        price: 65.00,
        isVegetarian: false,
        isVegan: false,
        isHalal: true,
        prepTime: 25,
        orderCount: 89,
        averageRating: 4.8,
        reviewCount: 45
      },
      {
        id: 'item-chicken-curry',
        restaurantId: restaurant.id,
        categoryId: curriesCategory.id,
        name: 'Chicken Curry with Rice',
        description: 'Spicy chicken curry with aromatic rice and sambals',
        price: 58.00,
        spiceLevel: 3,
        isHalal: true,
        prepTime: 20,
        orderCount: 76,
        averageRating: 4.6,
        reviewCount: 38
      },
      {
        id: 'item-vetkoek-mince',
        restaurantId: restaurant.id,
        categoryId: snacksCategory.id,
        name: 'Vetkoek with Mince',
        description: 'Traditional fried bread filled with spiced mince',
        price: 25.00,
        prepTime: 15,
        orderCount: 65,
        averageRating: 4.5,
        reviewCount: 32
      },
      {
        id: 'item-bunny-chow',
        restaurantId: restaurant.id,
        categoryId: curriesCategory.id,
        name: 'Bunny Chow (Mutton)',
        description: 'Durban-style curry served in a hollowed-out bread loaf',
        price: 75.00,
        spiceLevel: 4,
        isHalal: true,
        prepTime: 30,
        orderCount: 156,
        averageRating: 4.9,
        reviewCount: 87
      },
      {
        id: 'item-mageu',
        restaurantId: restaurant.id,
        categoryId: snacksCategory.id,
        name: 'Traditional Mageu',
        description: 'Fermented maize drink - refreshing and nutritious',
        price: 15.00,
        isVegetarian: true,
        prepTime: 5,
        orderCount: 201,
        averageRating: 4.3,
        reviewCount: 67
      }
    ];

    for (const item of menuItems) {
      await prisma.menuItem.upsert({
        where: { id: item.id },
        update: {},
        create: item
      });
    }

    console.log('✅ Menu items created:', menuItems.length);

    // Create sample customers
    const customerUser = await prisma.user.upsert({
      where: { email: 'thabo@example.com' },
      update: {},
      create: {
        id: 'user-thabo-001',
        kindeId: 'kinde_customer_001',
        email: 'thabo@example.com',
        firstName: 'Thabo',
        lastName: 'Mthembu',
        phone: '+27987654321'
      }
    });

    const customerProfile = await prisma.customerProfile.upsert({
      where: { userId: customerUser.id },
      update: {},
      create: {
        id: 'customer-thabo-001',
        userId: customerUser.id,
        preferredLanguage: 'en'
      }
    });

    // Create customer address
    const address = await prisma.customerAddress.upsert({
      where: { id: 'addr-thabo-001' },
      update: {},
      create: {
        id: 'addr-thabo-001',
        customerId: customerProfile.id,
        label: 'Home',
        address: '456 Mandela Street',
        city: 'Soweto',
        province: 'Gauteng',
        postalCode: '1809',
        country: 'ZA',
        what3words: 'plans.backer.toned',
        w3wLat: -26.2368,
        w3wLng: 27.8953,
        latitude: -26.2368,
        longitude: 27.8953,
        isDefault: true,
        deliveryInstructions: 'Blue gate, second house from the corner'
      }
    });

    console.log('✅ Customer and address created');

    // Create sample orders
    const orders = [
      {
        id: 'order-001',
        orderNumber: 'KE-2024-001',
        customerId: customerProfile.id,
        restaurantId: restaurant.id,
        addressId: address.id,
        status: OrderStatus.DELIVERED,
        subtotal: 125.00,
        deliveryFee: 25.00,
        commission: 18.75,
        total: 150.00,
        paymentStatus: PaymentStatus.COMPLETED,
        paymentMethod: 'card',
        specialInstructions: 'Please ring the bell twice',
        estimatedDeliveryTime: new Date('2025-09-15T19:30:00Z'),
        deliveredAt: new Date('2025-09-15T19:25:00Z'),
        createdAt: new Date('2025-09-15T18:30:00Z')
      },
      {
        id: 'order-002',
        orderNumber: 'KE-2024-002',
        customerId: customerProfile.id,
        restaurantId: restaurant.id,
        addressId: address.id,
        status: OrderStatus.PREPARING,
        subtotal: 90.00,
        deliveryFee: 25.00,
        commission: 13.50,
        total: 115.00,
        paymentStatus: PaymentStatus.COMPLETED,
        paymentMethod: 'card',
        createdAt: new Date('2025-09-16T12:00:00Z')
      }
    ];

    for (const order of orders) {
      await prisma.order.upsert({
        where: { id: order.id },
        update: {},
        create: order
      });
    }

    console.log('✅ Sample orders created:', orders.length);

    // Create order items
    const orderItems = [
      {
        id: 'oi-001',
        orderId: 'order-001',
        menuItemId: 'item-beef-stew',
        quantity: 1,
        unitPrice: 65.00,
        totalPrice: 65.00
      },
      {
        id: 'oi-002',
        orderId: 'order-001',
        menuItemId: 'item-bunny-chow',
        quantity: 1,
        unitPrice: 75.00,
        totalPrice: 75.00,
        specialNotes: 'Extra spicy please'
      },
      {
        id: 'oi-003',
        orderId: 'order-002',
        menuItemId: 'item-chicken-curry',
        quantity: 1,
        unitPrice: 58.00,
        totalPrice: 58.00
      },
      {
        id: 'oi-004',
        orderId: 'order-002',
        menuItemId: 'item-vetkoek-mince',
        quantity: 2,
        unitPrice: 25.00,
        totalPrice: 50.00
      }
    ];

    for (const item of orderItems) {
      await prisma.orderItem.upsert({
        where: { id: item.id },
        update: {},
        create: item
      });
    }

    console.log('✅ Order items created:', orderItems.length);

    // Create sample reviews
    const reviews = [
      {
        id: 'review-001',
        customerId: customerProfile.id,
        restaurantId: restaurant.id,
        orderId: 'order-001',
        rating: 5,
        comment: 'Amazing bunny chow! Authentic Durban taste. Fast delivery to my what3words address.',
        isVerified: true,
        createdAt: new Date('2025-09-15T20:00:00Z')
      },
      {
        id: 'review-002',
        customerId: customerProfile.id,
        restaurantId: restaurant.id,
        menuItemId: 'item-beef-stew',
        rating: 5,
        comment: 'Best beef stew in Soweto! The pap was perfectly cooked.',
        isVerified: true,
        createdAt: new Date('2025-09-14T18:30:00Z')
      }
    ];

    for (const review of reviews) {
      await prisma.review.upsert({
        where: { id: review.id },
        update: {},
        create: review
      });
    }

    console.log('✅ Reviews created:', reviews.length);

    console.log('🎉 Database seeding completed successfully!');
    console.log(`📊 Created: 1 restaurant, ${menuItems.length} menu items, ${orders.length} orders, ${reviews.length} reviews`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run the seed function
seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });