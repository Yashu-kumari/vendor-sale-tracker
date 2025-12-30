import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const API_BASE = 'http://localhost:3000/api';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }, [token]);

  const login = async (username, password) => {
    const response = await axios.post(`${API_BASE}/login`, { username, password });
    setToken(response.data.token);
    setUser(response.data.user);
    localStorage.setItem('token', response.data.token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    return response.data;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
  };

  const api = {
    getSales: () => axios.get(`${API_BASE}/sales`),
    addSale: (data) => axios.post(`${API_BASE}/sales`, data),
    deleteSale: (id) => axios.delete(`${API_BASE}/sales/${id}`),
    getAnalytics: () => axios.get(`${API_BASE}/analytics`),
    exportCSV: () => window.open(`${API_BASE}/export/csv`, '_blank'),
    exportPDF: () => window.open(`${API_BASE}/export/pdf`, '_blank')
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, api }}>
      {children}
    </AuthContext.Provider>
  );
};