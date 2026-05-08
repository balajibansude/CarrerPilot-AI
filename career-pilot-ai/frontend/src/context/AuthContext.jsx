import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';

// ── Axios defaults ────────────────────────────────────────────────────────────
// withCredentials: true sends httpOnly cookies on every request automatically
axios.defaults.withCredentials = true;

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);
  // Store accessToken in memory only (never localStorage — XSS safe)
  const accessTokenRef = useRef(null);

  // ── Axios request interceptor — attach in-memory access token ──────────────
  useEffect(() => {
    const reqInterceptor = axios.interceptors.request.use((config) => {
      if (accessTokenRef.current) {
        config.headers['Authorization'] = `Bearer ${accessTokenRef.current}`;
      }
      return config;
    });

    // ── Axios response interceptor — auto-refresh on 401 ─────────────────────
    const resInterceptor = axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const original = error.config;

        // If 401 and not already retried and not the refresh endpoint itself
        if (
          error.response?.status === 401 &&
          !original._retry &&
          !original.url?.includes('/auth/refresh') &&
          !original.url?.includes('/auth/login')
        ) {
          original._retry = true;
          try {
            const { data } = await axios.post('/api/auth/refresh');
            // Store new access token in memory
            accessTokenRef.current = data.accessToken;
            original.headers['Authorization'] = `Bearer ${data.accessToken}`;
            return axios(original); // Retry original request
          } catch {
            // Refresh failed — user needs to log in again
            setUser(null);
            accessTokenRef.current = null;
          }
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.request.eject(reqInterceptor);
      axios.interceptors.response.eject(resInterceptor);
    };
  }, []);

  // ── Fetch current user on mount (uses httpOnly cookie automatically) ────────
  const fetchUser = useCallback(async () => {
    try {
      const { data } = await axios.get('/api/auth/me');
      setUser(data.user);
    } catch {
      setUser(null);
      accessTokenRef.current = null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // ── Register ──────────────────────────────────────────────────────────────
  const register = async (name, email, password) => {
    const { data } = await axios.post('/api/auth/register', { name, email, password });
    accessTokenRef.current = data.accessToken;
    setUser(data.user);
    return data;
  };

  // ── Login ─────────────────────────────────────────────────────────────────
  const login = async (email, password) => {
    const { data } = await axios.post('/api/auth/login', { email, password });
    accessTokenRef.current = data.accessToken;
    setUser(data.user);
    return data;
  };

  // ── Logout ────────────────────────────────────────────────────────────────
  const logout = async () => {
    try {
      await axios.post('/api/auth/logout');
    } catch {
      // Continue logout even if server call fails
    } finally {
      accessTokenRef.current = null;
      setUser(null);
      localStorage.removeItem('assessmentResults'); // Clean up app data
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
