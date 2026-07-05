import { createContext, useContext, useEffect, useState } from 'react';
import { setAuthToken, getProfile, loginRequest, registerRequest } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('fitai_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('fitai_token'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      setAuthToken(token);
      localStorage.setItem('fitai_token', token);
    } else {
      localStorage.removeItem('fitai_token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('fitai_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('fitai_user');
    }
  }, [user]);

  const refreshProfile = async () => {
    try {
      const { data } = await getProfile();
      setUser(data);
    } catch (error) {
      console.error(error);
      logout();
    }
  };

  const login = async (credentials) => {
    setLoading(true);
    const { data } = await loginRequest(credentials);
    if (data.token) {
      setToken(data.token);
      setUser(data.user);
    }
    setLoading(false);
    return data;
  };

  const register = async (details) => {
    setLoading(true);
    const { data } = await registerRequest(details);
    if (data.token) {
      setToken(data.token);
      setUser(data.user);
    }
    setLoading(false);
    return data;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setAuthToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
