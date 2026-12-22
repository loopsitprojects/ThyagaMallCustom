'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CustomerAuthUser, CustomerProfileInput } from '@/types';
import { api } from '@/services/api';

interface AuthContextType {
  user: CustomerAuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  loginWithGoogleCode: (code: string) => Promise<{
    success: boolean;
    message?: string;
    redirect?: string;
  }>;
  register: (data: {
    first_name: string;
    last_name: string;
    name?: string;
    email: string;
    phone: string;
    password: string;
    password_confirmation: string;
  }) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  /** Saves name, mobile number and delivery address; throws with the server's message if they are refused. */
  updateProfile: (data: CustomerProfileInput) => Promise<string>;
  /** True after a Google sign-in when the mobile number or delivery address is still missing. */
  isProfilePromptOpen: boolean;
  closeProfilePrompt: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'thyaga_customer_token';
const USER_KEY = 'thyaga_customer_user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<CustomerAuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProfilePromptOpen, setIsProfilePromptOpen] = useState(false);

  const storeUser = (nextUser: CustomerAuthUser) => {
    setUser(nextUser);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
  };

  // Initialize session from localStorage
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      const storedUser = localStorage.getItem(USER_KEY);

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));

        // Re-validate token in background
        api.customerGetMe(storedToken)
          .then((res) => {
            if (res.success && res.user) {
              setUser(res.user);
              localStorage.setItem(USER_KEY, JSON.stringify(res.user));
            }
          })
          .catch(() => {
            // Token expired or invalid
            localStorage.removeItem(TOKEN_KEY);
            localStorage.removeItem(USER_KEY);
            setToken(null);
            setUser(null);
          });
      }
    } catch {
      // LocalStorage access error
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await api.customerLogin({ email, password });
      if (res.success && res.token && res.user) {
        setToken(res.token);
        setUser(res.user);
        localStorage.setItem(TOKEN_KEY, res.token);
        localStorage.setItem(USER_KEY, JSON.stringify(res.user));
        return { success: true, message: res.message };
      }
      return { success: false, message: res.message || 'Login failed' };
    } catch (err: unknown) {
      return { success: false, message: (err instanceof Error && err.message) || 'Invalid email or password' };
    }
  };

  const register = async (data: {
    first_name: string;
    last_name: string;
    name?: string;
    email: string;
    phone: string;
    password: string;
    password_confirmation: string;
  }) => {
    try {
      const res = await api.customerRegister(data);
      if (res.success && res.token && res.user) {
        setToken(res.token);
        setUser(res.user);
        localStorage.setItem(TOKEN_KEY, res.token);
        localStorage.setItem(USER_KEY, JSON.stringify(res.user));
        return { success: true, message: res.message };
      }
      return { success: false, message: res.message || 'Registration failed' };
    } catch (err: unknown) {
      return { success: false, message: (err instanceof Error && err.message) || 'Could not complete registration' };
    }
  };

  const logout = async () => {
    if (token) {
      try {
        await api.customerLogout(token);
      } catch {
        // Continue clearing client credentials regardless
      }
    }
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
    setIsProfilePromptOpen(false);
  };

  const updateProfile = async (data: CustomerProfileInput) => {
    if (!token) {
      throw new Error('Please sign in again to save your details.');
    }
    const res = await api.customerUpdateProfile(token, data);
    storeUser(res.user);
    if (res.user.profile_complete) {
      setIsProfilePromptOpen(false);
    }
    return res.message;
  };

  const refreshProfile = async () => {
    if (!token) return;
    try {
      const res = await api.customerGetMe(token);
      if (res.success && res.user) {
        setUser(res.user);
        localStorage.setItem(USER_KEY, JSON.stringify(res.user));
      }
    } catch {
      // Ignore
    }
  };

  const loginWithGoogleCode = async (code: string) => {
    try {
      const res = await api.exchangeGoogleAuthCode(code);
      if (res.success && res.token && res.user) {
        setToken(res.token);
        setUser(res.user);
        localStorage.setItem(TOKEN_KEY, res.token);
        localStorage.setItem(USER_KEY, JSON.stringify(res.user));
        // Asked on every Google sign-in until the details are given; "Remind me later" only closes it.
        setIsProfilePromptOpen(res.user.profile_complete === false);
        return {
          success: true,
          message: res.message,
          redirect: res.redirect,
        };
      }
      return { success: false, message: res.message || 'Google sign-in failed.' };
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to complete Google sign-in. Please try again.';
      return { success: false, message };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        isLoading,
        login,
        loginWithGoogleCode,
        register,
        logout,
        refreshProfile,
        updateProfile,
        isProfilePromptOpen,
        closeProfilePrompt: () => setIsProfilePromptOpen(false),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
