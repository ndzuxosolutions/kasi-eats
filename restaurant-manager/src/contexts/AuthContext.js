import React, { createContext, useContext, useEffect, useState } from 'react';
import { useKindeAuth } from '@kinde-oss/kinde-auth-react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const {
    login,
    register,
    logout,
    getToken,
    getUser,
    getUserOrganizations,
    isAuthenticated,
    isLoading,
    user,
    permissions,
    organization,
    userOrganizations,
    getPermission,
    getClaim
  } = useKindeAuth();

  const [authState, setAuthState] = useState({
    user: null,
    organization: null,
    permissions: [],
    accessToken: null,
    isLoading: true,
    isAuthenticated: false
  });

  useEffect(() => {
    const updateAuthState = async () => {
      if (isLoading) return;

      try {
        let accessToken = null;
        let currentUser = null;
        let currentOrg = null;
        let userPerms = [];

        if (isAuthenticated && user) {
          accessToken = await getToken();
          currentUser = user;
          currentOrg = organization;
          userPerms = permissions || [];
        }

        setAuthState({
          user: currentUser,
          organization: currentOrg,
          permissions: userPerms,
          accessToken,
          isLoading: false,
          isAuthenticated
        });
      } catch (error) {
        console.error('Error updating auth state:', error);
        setAuthState(prev => ({
          ...prev,
          isLoading: false,
          isAuthenticated: false
        }));
      }
    };

    updateAuthState();
  }, [isLoading, isAuthenticated, user, organization, permissions, getToken]);

  const handleLogin = async (orgCode = null) => {
    try {
      const loginParams = {
        authUrlParams: {
          connection_id: process.env.REACT_APP_KINDE_CONNECTION_ID
        }
      };

      if (orgCode) {
        loginParams.org_code = orgCode;
      }

      await login(loginParams);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const handleRegister = async (orgCode = null) => {
    try {
      const registerParams = {
        authUrlParams: {
          connection_id: process.env.REACT_APP_KINDE_CONNECTION_ID
        }
      };

      if (orgCode) {
        registerParams.org_code = orgCode;
      }

      await register(registerParams);
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setAuthState({
        user: null,
        organization: null,
        permissions: [],
        accessToken: null,
        isLoading: false,
        isAuthenticated: false
      });
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  const hasPermission = (permission) => {
    if (!authState.isAuthenticated || !authState.permissions) return false;
    return getPermission(permission)?.isGranted || false;
  };

  const hasRole = (role) => {
    if (!authState.isAuthenticated || !authState.user) return false;
    const userRoles = getClaim('roles') || [];
    return userRoles.includes(role);
  };

  const getAuthHeaders = () => {
    if (!authState.accessToken) return {};
    return {
      'Authorization': `Bearer ${authState.accessToken}`,
      'Content-Type': 'application/json'
    };
  };

  const refreshToken = async () => {
    try {
      if (isAuthenticated) {
        const newToken = await getToken();
        setAuthState(prev => ({
          ...prev,
          accessToken: newToken
        }));
        return newToken;
      }
      return null;
    } catch (error) {
      console.error('Token refresh error:', error);
      throw error;
    }
  };

  const isRestaurantOwner = () => {
    return hasRole('restaurant_owner') || hasPermission('manage:restaurant');
  };

  const isRestaurantManager = () => {
    return hasRole('restaurant_manager') || hasPermission('manage:menu');
  };

  const isRestaurantStaff = () => {
    return hasRole('restaurant_staff') || hasPermission('view:orders');
  };

  const canAccessManagerApp = () => {
    return isRestaurantOwner() || isRestaurantManager();
  };

  const value = {
    // Auth state
    ...authState,

    // Auth methods
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    refreshToken,

    // Permission checks
    hasPermission,
    hasRole,
    isRestaurantOwner,
    isRestaurantManager,
    isRestaurantStaff,
    canAccessManagerApp,

    // Utilities
    getAuthHeaders,

    // Organization data
    userOrganizations,
    getUserOrganizations,

    // Raw Kinde methods for advanced use
    getUser,
    getClaim,
    getPermission
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};