import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on app start
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const userData = await AsyncStorage.getItem('userData');
      
      if (token && userData) {
        setIsAuthenticated(true);
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { data } = response.data;

      // Ensure metrics object exists on user
      const dataWithMetrics = {
        ...data,
        metrics: data.metrics || null,
      };

      // Store token and user data
      await AsyncStorage.setItem('userToken', dataWithMetrics.token);
      await AsyncStorage.setItem('userData', JSON.stringify(dataWithMetrics));

      setIsAuthenticated(true);
      setUser(dataWithMetrics);

      return { success: true, data: dataWithMetrics };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await api.post('/auth/register', { name, email, password });
      const { data } = response.data;

      const dataWithMetrics = {
        ...data,
        metrics: data.metrics || null,
      };

      // Store token and user data
      await AsyncStorage.setItem('userToken', dataWithMetrics.token);
      await AsyncStorage.setItem('userData', JSON.stringify(dataWithMetrics));

      setIsAuthenticated(true);
      setUser(dataWithMetrics);

      return { success: true, data: dataWithMetrics };
    } catch (error) {
      console.error('Registration error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');
      setIsAuthenticated(false);
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateUser = (userData) => {
    setUser(userData);
    AsyncStorage.setItem('userData', JSON.stringify(userData));
  };

  const updateMetrics = (metrics) => {
    const updated = {
      ...user,
      metrics: {
        ...user?.metrics,
        ...metrics,
      },
    };
    updateUser(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        loading,
        login,
        register,
        logout,
        updateUser,
        updateMetrics,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
