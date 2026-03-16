/**
 * 认证上下文
 * 管理用户登录状态、token 存储、自动获取用户信息
 */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiFetch, setToken, clearToken, hasToken } from '../lib/api';

interface User {
  id: string;
  username: string;
  email: string;
  plan_type: string;
  plan_expires_at: string | null;
  kill_switch: boolean;
  auto_start: boolean;
  two_fa_enabled: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

/**
 * 自定义 Hook：获取认证上下文
 * 必须在 AuthProvider 内部使用
 */
export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth 必须在 AuthProvider 内部使用');
  }
  return ctx;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

/**
 * 认证 Provider
 * 包裹应用根组件，提供登录/注册/登出和用户状态管理
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  /** 从后端获取当前用户信息 */
  const refreshUser = useCallback(async () => {
    if (!hasToken()) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const userData = await apiFetch<User>('/api/auth/me');
      setUser(userData);
    } catch {
      // token 无效或过期时清除
      clearToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  /** 应用启动时自动检查登录状态 */
  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  /** 登录：调用后端 API 获取 token，然后刷新用户信息 */
  const login = async (email: string, password: string) => {
    const data = await apiFetch<{ access_token: string }>('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    setToken(data.access_token);
    await refreshUser();
  };

  /** 注册：调用后端 API 创建用户并获取 token */
  const register = async (username: string, email: string, password: string) => {
    const data = await apiFetch<{ access_token: string }>('/api/auth/register', {
      method: 'POST',
      body: { username, email, password },
    });
    setToken(data.access_token);
    await refreshUser();
  };

  /** 登出：清除 token 和用户状态 */
  const logout = () => {
    clearToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}
