import { AuthContext } from '../contexts/AuthContext';
import { useContext } from 'react';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

class ApiClient {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  setAuthContext(authContext) {
    this.authContext = authContext;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;

    const defaultHeaders = {
      'Content-Type': 'application/json',
    };

    if (this.authContext?.getAuthHeaders) {
      const authHeaders = this.authContext.getAuthHeaders();
      Object.assign(defaultHeaders, authHeaders);
    }

    const config = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);

      if (response.status === 401) {
        if (this.authContext?.refreshToken) {
          try {
            await this.authContext.refreshToken();
            const authHeaders = this.authContext.getAuthHeaders();
            Object.assign(config.headers, authHeaders);
            const retryResponse = await fetch(url, config);

            if (retryResponse.status === 401) {
              await this.authContext.logout();
              throw new Error('Authentication failed');
            }

            return this.handleResponse(retryResponse);
          } catch (refreshError) {
            await this.authContext.logout();
            throw new Error('Authentication failed');
          }
        } else {
          throw new Error('Authentication required');
        }
      }

      return this.handleResponse(response);
    } catch (error) {
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        throw new Error('Network error - please check your connection');
      }
      throw error;
    }
  }

  async handleResponse(response) {
    const contentType = response.headers.get('content-type');

    if (contentType && contentType.includes('application/json')) {
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    }

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response;
  }

  async get(endpoint, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    return this.request(url, { method: 'GET' });
  }

  async post(endpoint, data = null, options = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : null,
      ...options,
    });
  }

  async put(endpoint, data = null, options = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : null,
      ...options,
    });
  }

  async patch(endpoint, data = null, options = {}) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : null,
      ...options,
    });
  }

  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }

  async uploadFile(endpoint, file, additionalData = {}) {
    const formData = new FormData();
    formData.append('file', file);

    Object.keys(additionalData).forEach(key => {
      formData.append(key, additionalData[key]);
    });

    const headers = {};
    if (this.authContext?.getAuthHeaders) {
      const authHeaders = this.authContext.getAuthHeaders();
      Object.assign(headers, authHeaders);
      delete headers['Content-Type'];
    }

    return this.request(endpoint, {
      method: 'POST',
      body: formData,
      headers,
    });
  }
}

const apiClient = new ApiClient();

export const useApiClient = () => {
  const authContext = useContext(AuthContext);

  if (authContext) {
    apiClient.setAuthContext(authContext);
  }

  return apiClient;
};

export default apiClient;