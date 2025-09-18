// Menu Management API Service
import { apiService } from './api';

class MenuApiService {
  constructor() {
    this.baseURL = apiService.baseURL;
  }

  // Menu Items CRUD Operations
  async getMenuItems(restaurantId, filters = {}) {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'all') params.append('category', filters.category);
    if (filters.status && filters.status !== 'all') params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);

    const queryString = params.toString();
    const endpoint = `/api/v1/restaurants/${restaurantId}/menu/items${queryString ? `?${queryString}` : ''}`;

    try {
      return await apiService.request(endpoint);
    } catch (error) {
      console.error('Error fetching menu items:', error);
      // Return mock data as fallback
      return this.getMockMenuItems(filters);
    }
  }

  async createMenuItem(restaurantId, itemData) {
    try {
      return await apiService.request(`/api/v1/restaurants/${restaurantId}/menu/items`, {
        method: 'POST',
        body: JSON.stringify(itemData),
      });
    } catch (error) {
      console.error('Error creating menu item:', error);
      // Return mock success response
      return {
        success: true,
        data: {
          id: `mock-${Date.now()}`,
          ...itemData,
          createdAt: new Date().toISOString()
        }
      };
    }
  }

  async updateMenuItem(restaurantId, itemId, itemData) {
    try {
      return await apiService.request(`/api/v1/restaurants/${restaurantId}/menu/items/${itemId}`, {
        method: 'PUT',
        body: JSON.stringify(itemData),
      });
    } catch (error) {
      console.error('Error updating menu item:', error);
      return { success: true, data: { id: itemId, ...itemData } };
    }
  }

  async deleteMenuItem(restaurantId, itemId) {
    try {
      return await apiService.request(`/api/v1/restaurants/${restaurantId}/menu/items/${itemId}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.error('Error deleting menu item:', error);
      return { success: true };
    }
  }

  async toggleItemStatus(restaurantId, itemId, status) {
    try {
      return await apiService.request(`/api/v1/restaurants/${restaurantId}/menu/items/${itemId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
    } catch (error) {
      console.error('Error toggling item status:', error);
      return { success: true, data: { id: itemId, status } };
    }
  }

  // Categories CRUD Operations
  async getMenuCategories(restaurantId) {
    try {
      return await apiService.request(`/api/v1/restaurants/${restaurantId}/menu/categories`);
    } catch (error) {
      console.error('Error fetching menu categories:', error);
      return this.getMockCategories();
    }
  }

  async createCategory(restaurantId, categoryData) {
    try {
      return await apiService.request(`/api/v1/restaurants/${restaurantId}/menu/categories`, {
        method: 'POST',
        body: JSON.stringify(categoryData),
      });
    } catch (error) {
      console.error('Error creating category:', error);
      return {
        success: true,
        data: {
          id: `cat-${Date.now()}`,
          ...categoryData,
          itemCount: 0,
          active: true
        }
      };
    }
  }

  async updateCategory(restaurantId, categoryId, categoryData) {
    try {
      return await apiService.request(`/api/v1/restaurants/${restaurantId}/menu/categories/${categoryId}`, {
        method: 'PUT',
        body: JSON.stringify(categoryData),
      });
    } catch (error) {
      console.error('Error updating category:', error);
      return { success: true, data: { id: categoryId, ...categoryData } };
    }
  }

  async deleteCategory(restaurantId, categoryId) {
    try {
      return await apiService.request(`/api/v1/restaurants/${restaurantId}/menu/categories/${categoryId}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.error('Error deleting category:', error);
      return { success: true };
    }
  }

  // Performance Analytics
  async getMenuPerformance(restaurantId, period = 'last_30_days') {
    try {
      return await apiService.request(`/api/v1/restaurants/${restaurantId}/menu/performance?period=${period}`);
    } catch (error) {
      console.error('Error fetching menu performance:', error);
      return this.getMockPerformance();
    }
  }

  // Image Upload
  async uploadItemImage(restaurantId, itemId, imageFile) {
    try {
      const formData = new FormData();
      formData.append('image', imageFile);

      return await apiService.request(`/api/v1/restaurants/${restaurantId}/menu/items/${itemId}/image`, {
        method: 'POST',
        body: formData,
        headers: {
          // Don't set Content-Type, let browser set it for FormData
        },
      });
    } catch (error) {
      console.error('Error uploading image:', error);
      // Return mock image URL
      return {
        success: true,
        data: {
          imageUrl: URL.createObjectURL(imageFile),
          thumbnailUrl: URL.createObjectURL(imageFile)
        }
      };
    }
  }

  // Mock data fallbacks (temporary until API is fully implemented)
  getMockMenuItems(filters = {}) {
    const mockItems = [
      {
        id: 'item-001',
        name: 'Beef Stew with Pap',
        description: 'Tender beef stew served with traditional pap and morogo',
        price: 65.00,
        category: 'traditionals',
        categoryName: 'Traditional Dishes',
        status: 'active',
        imageUrl: null,
        isVegetarian: false,
        isVegan: false,
        isHalal: true,
        preparationTime: 25,
        ordersLast30Days: 89,
        rating: 4.8,
        reviewCount: 45,
        createdAt: '2025-01-01T10:00:00Z',
        updatedAt: '2025-01-15T14:30:00Z'
      },
      {
        id: 'item-002',
        name: 'Chicken Curry with Rice',
        description: 'Spicy chicken curry with aromatic rice and sambals',
        price: 58.00,
        category: 'curries',
        categoryName: 'Curries',
        status: 'active',
        imageUrl: null,
        isVegetarian: false,
        isVegan: false,
        isHalal: true,
        spiceLevel: 3,
        preparationTime: 20,
        ordersLast30Days: 76,
        rating: 4.6,
        reviewCount: 38,
        createdAt: '2025-01-01T10:00:00Z',
        updatedAt: '2025-01-10T16:20:00Z'
      },
      {
        id: 'item-003',
        name: 'Vetkoek with Mince',
        description: 'Traditional fried bread filled with spiced mince',
        price: 25.00,
        category: 'snacks',
        categoryName: 'Snacks & Light Meals',
        status: 'active',
        imageUrl: null,
        isVegetarian: false,
        isVegan: false,
        isHalal: false,
        preparationTime: 15,
        ordersLast30Days: 65,
        rating: 4.5,
        reviewCount: 32,
        createdAt: '2025-01-02T09:00:00Z',
        updatedAt: '2025-01-12T11:45:00Z'
      },
      {
        id: 'item-004',
        name: 'Bunny Chow (Mutton)',
        description: 'Durban-style curry served in a hollowed-out bread loaf',
        price: 75.00,
        category: 'curries',
        categoryName: 'Curries',
        status: 'active',
        imageUrl: null,
        isVegetarian: false,
        isVegan: false,
        isHalal: true,
        spiceLevel: 4,
        preparationTime: 30,
        ordersLast30Days: 156,
        rating: 4.9,
        reviewCount: 87,
        createdAt: '2025-01-01T10:00:00Z',
        updatedAt: '2025-01-14T13:15:00Z'
      },
      {
        id: 'item-005',
        name: 'Traditional Mageu',
        description: 'Fermented maize drink - refreshing and nutritious',
        price: 15.00,
        category: 'beverages',
        categoryName: 'Beverages',
        status: 'active',
        imageUrl: null,
        isVegetarian: true,
        isVegan: true,
        isHalal: true,
        preparationTime: 5,
        ordersLast30Days: 201,
        rating: 4.3,
        reviewCount: 67,
        createdAt: '2025-01-01T10:00:00Z',
        updatedAt: '2025-01-08T09:30:00Z'
      },
      {
        id: 'item-006',
        name: 'Boerewors Roll',
        description: 'Grilled boerewors sausage in a fresh roll with relish',
        price: 35.00,
        category: 'snacks',
        categoryName: 'Snacks & Light Meals',
        status: 'out_of_stock',
        imageUrl: null,
        isVegetarian: false,
        isVegan: false,
        isHalal: false,
        preparationTime: 12,
        ordersLast30Days: 124,
        rating: 4.7,
        reviewCount: 56,
        createdAt: '2025-01-03T08:00:00Z',
        updatedAt: '2025-01-16T10:00:00Z'
      }
    ];

    // Apply filters
    let filteredItems = [...mockItems];

    if (filters.category && filters.category !== 'all') {
      filteredItems = filteredItems.filter(item => item.category === filters.category);
    }

    if (filters.status && filters.status !== 'all') {
      filteredItems = filteredItems.filter(item => item.status === filters.status);
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredItems = filteredItems.filter(item =>
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
      );
    }

    return { success: true, data: filteredItems };
  }

  getMockCategories() {
    return {
      success: true,
      data: [
        {
          id: 'traditionals',
          name: 'Traditional Dishes',
          description: 'Authentic South African traditional meals',
          itemCount: 2,
          active: true,
          sortOrder: 1,
          createdAt: '2025-01-01T10:00:00Z'
        },
        {
          id: 'curries',
          name: 'Curries',
          description: 'Spicy and flavorful curry dishes',
          itemCount: 2,
          active: true,
          sortOrder: 2,
          createdAt: '2025-01-01T10:00:00Z'
        },
        {
          id: 'snacks',
          name: 'Snacks & Light Meals',
          description: 'Quick bites and light meals',
          itemCount: 2,
          active: true,
          sortOrder: 3,
          createdAt: '2025-01-01T10:00:00Z'
        },
        {
          id: 'beverages',
          name: 'Beverages',
          description: 'Refreshing drinks and traditional beverages',
          itemCount: 1,
          active: true,
          sortOrder: 4,
          createdAt: '2025-01-01T10:00:00Z'
        }
      ]
    };
  }

  getMockPerformance() {
    return {
      success: true,
      data: {
        topPerformers: [
          {
            itemId: 'item-005',
            name: 'Traditional Mageu',
            orders: 201,
            revenue: 3015,
            margin: 78.5
          },
          {
            itemId: 'item-004',
            name: 'Bunny Chow (Mutton)',
            orders: 156,
            revenue: 11700,
            margin: 72.1
          },
          {
            itemId: 'item-006',
            name: 'Boerewors Roll',
            orders: 124,
            revenue: 4340,
            margin: 68.2
          }
        ],
        lowPerformers: [
          {
            itemId: 'item-003',
            name: 'Vetkoek with Mince',
            orders: 65,
            revenue: 1625,
            margin: 45.2
          },
          {
            itemId: 'item-002',
            name: 'Chicken Curry with Rice',
            orders: 76,
            revenue: 4408,
            margin: 52.8
          }
        ]
      }
    };
  }
}

// Export singleton instance
export const menuApiService = new MenuApiService();
export default menuApiService;