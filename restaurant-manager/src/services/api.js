// API service for connecting to Kasi Eats backend
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3008';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;

    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Restaurant Dashboard endpoints
  async getRestaurantDashboard(restaurantId) {
    return this.request(`/api/v1/restaurants/${restaurantId}/dashboard`);
  }

  async getRestaurant(restaurantId) {
    return this.request(`/api/v1/restaurants/${restaurantId}`);
  }

  async updateRestaurant(restaurantId, data) {
    return this.request(`/api/v1/restaurants/${restaurantId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async getRestaurantAnalytics(restaurantId, period = 'last_30_days') {
    return this.request(`/api/v1/restaurants/${restaurantId}/analytics?period=${period}`);
  }

  async getRestaurantOrders(restaurantId, { status, page = 1, limit = 20 } = {}) {
    const params = new URLSearchParams({ page, limit });
    if (status) params.append('status', status);

    return this.request(`/api/v1/restaurants/${restaurantId}/orders?${params}`);
  }

  async updateRestaurantStatus(restaurantId, isAcceptingOrders) {
    return this.request(`/api/v1/restaurants/${restaurantId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ isAcceptingOrders }),
    });
  }

  async getDeliveryAreas(restaurantId) {
    return this.request(`/api/v1/restaurants/${restaurantId}/delivery-areas`);
  }

  async getTopItems(restaurantId, limit = 10) {
    return this.request(`/api/v1/restaurants/${restaurantId}/top-items?limit=${limit}`);
  }

  async getRestaurantFeedback(restaurantId, { page = 1, limit = 10 } = {}) {
    const params = new URLSearchParams({ page, limit });
    return this.request(`/api/v1/restaurants/${restaurantId}/feedback?${params}`);
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

// Export singleton instance
export const apiService = new ApiService();

// Export class for testing
export default ApiService;