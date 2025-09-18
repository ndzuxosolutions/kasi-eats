import { useState, useEffect, useMemo, useCallback } from 'react';
import { menuApiService } from '../services/menuApi';

// Debounce hook for search optimization
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// Main menu management hook
export const useMenu = (restaurantId) => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [performance, setPerformance] = useState({ topPerformers: [], lowPerformers: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Debounced search term for performance
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Load initial data
  useEffect(() => {
    loadMenuData();
  }, [restaurantId]);

  // Load menu data from API
  const loadMenuData = useCallback(async () => {
    if (!restaurantId) return;

    setLoading(true);
    setError(null);

    try {
      const [itemsResponse, categoriesResponse, performanceResponse] = await Promise.all([
        menuApiService.getMenuItems(restaurantId),
        menuApiService.getMenuCategories(restaurantId),
        menuApiService.getMenuPerformance(restaurantId)
      ]);

      if (itemsResponse.success) {
        setMenuItems(itemsResponse.data);
      }

      if (categoriesResponse.success) {
        setCategories(categoriesResponse.data);
      }

      if (performanceResponse.success) {
        setPerformance(performanceResponse.data);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error loading menu data:', err);
    } finally {
      setLoading(false);
    }
  }, [restaurantId]);

  // Filtered items with memoization for performance
  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesSearch = !debouncedSearchTerm ||
        item.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase());

      const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [menuItems, debouncedSearchTerm, categoryFilter, statusFilter]);

  // Menu statistics
  const menuStats = useMemo(() => {
    const totalItems = menuItems.length;
    const totalCategories = categories.length;
    const averagePrice = menuItems.length > 0
      ? menuItems.reduce((sum, item) => sum + item.price, 0) / menuItems.length
      : 0;
    const averageRating = menuItems.length > 0
      ? menuItems.reduce((sum, item) => sum + (item.rating || 0), 0) / menuItems.length
      : 0;

    return {
      totalItems,
      totalCategories,
      averagePrice,
      averageRating
    };
  }, [menuItems, categories]);

  // CRUD operations
  const createItem = useCallback(async (itemData) => {
    try {
      const response = await menuApiService.createMenuItem(restaurantId, itemData);
      if (response.success) {
        setMenuItems(prev => [...prev, response.data]);
        return { success: true, data: response.data };
      }
      throw new Error('Failed to create item');
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, [restaurantId]);

  const updateItem = useCallback(async (itemId, itemData) => {
    try {
      const response = await menuApiService.updateMenuItem(restaurantId, itemId, itemData);
      if (response.success) {
        setMenuItems(prev =>
          prev.map(item => item.id === itemId ? { ...item, ...response.data } : item)
        );
        return { success: true, data: response.data };
      }
      throw new Error('Failed to update item');
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, [restaurantId]);

  const deleteItem = useCallback(async (itemId) => {
    try {
      const response = await menuApiService.deleteMenuItem(restaurantId, itemId);
      if (response.success) {
        setMenuItems(prev => prev.filter(item => item.id !== itemId));
        return { success: true };
      }
      throw new Error('Failed to delete item');
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, [restaurantId]);

  const toggleItemStatus = useCallback(async (itemId, newStatus) => {
    try {
      const response = await menuApiService.toggleItemStatus(restaurantId, itemId, newStatus);
      if (response.success) {
        setMenuItems(prev =>
          prev.map(item => item.id === itemId ? { ...item, status: newStatus } : item)
        );
        return { success: true };
      }
      throw new Error('Failed to toggle item status');
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, [restaurantId]);

  const uploadItemImage = useCallback(async (itemId, imageFile) => {
    try {
      const response = await menuApiService.uploadItemImage(restaurantId, itemId, imageFile);
      if (response.success) {
        setMenuItems(prev =>
          prev.map(item =>
            item.id === itemId
              ? { ...item, imageUrl: response.data.imageUrl, thumbnailUrl: response.data.thumbnailUrl }
              : item
          )
        );
        return { success: true, data: response.data };
      }
      throw new Error('Failed to upload image');
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, [restaurantId]);

  // Category operations
  const createCategory = useCallback(async (categoryData) => {
    try {
      const response = await menuApiService.createCategory(restaurantId, categoryData);
      if (response.success) {
        setCategories(prev => [...prev, response.data]);
        return { success: true, data: response.data };
      }
      throw new Error('Failed to create category');
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, [restaurantId]);

  const updateCategory = useCallback(async (categoryId, categoryData) => {
    try {
      const response = await menuApiService.updateCategory(restaurantId, categoryId, categoryData);
      if (response.success) {
        setCategories(prev =>
          prev.map(cat => cat.id === categoryId ? { ...cat, ...response.data } : cat)
        );
        return { success: true, data: response.data };
      }
      throw new Error('Failed to update category');
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, [restaurantId]);

  const deleteCategory = useCallback(async (categoryId) => {
    try {
      const response = await menuApiService.deleteCategory(restaurantId, categoryId);
      if (response.success) {
        setCategories(prev => prev.filter(cat => cat.id !== categoryId));
        return { success: true };
      }
      throw new Error('Failed to delete category');
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, [restaurantId]);

  // Refresh data
  const refresh = useCallback(() => {
    loadMenuData();
  }, [loadMenuData]);

  return {
    // Data
    menuItems: filteredItems,
    allMenuItems: menuItems,
    categories,
    performance,
    menuStats,

    // State
    loading,
    error,

    // Filters
    searchTerm,
    setSearchTerm,
    categoryFilter,
    setCategoryFilter,
    statusFilter,
    setStatusFilter,

    // Operations
    createItem,
    updateItem,
    deleteItem,
    toggleItemStatus,
    uploadItemImage,
    createCategory,
    updateCategory,
    deleteCategory,
    refresh
  };
};

// Hook for individual menu item management
export const useMenuItem = (restaurantId, itemId) => {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!restaurantId || !itemId) return;

    const loadItem = async () => {
      try {
        setLoading(true);
        const response = await menuApiService.getMenuItems(restaurantId, { id: itemId });
        if (response.success && response.data.length > 0) {
          setItem(response.data[0]);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadItem();
  }, [restaurantId, itemId]);

  const updateItem = useCallback(async (itemData) => {
    try {
      const response = await menuApiService.updateMenuItem(restaurantId, itemId, itemData);
      if (response.success) {
        setItem(prev => ({ ...prev, ...response.data }));
        return { success: true, data: response.data };
      }
      throw new Error('Failed to update item');
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  }, [restaurantId, itemId]);

  return {
    item,
    loading,
    error,
    updateItem
  };
};