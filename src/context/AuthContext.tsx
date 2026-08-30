/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { UserData, LoginResponse } from '../types/auth';
import { authService } from '../services/auth.service';

const STORAGE_KEY = 'st_portal_auth';

interface AuthContextType {
  user: UserData | null;
  isLoading: boolean;
  error: string | null;
  login: (username: string, password: string, remember?: boolean) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const mapUserData = useCallback((data: LoginResponse, fullUsername: string, password?: string): UserData => {
    const chargingTypes = ['', 'Offline charging', 'Online charging', 'Usage charging'];
    const statuses = ['Normal', 'Suspend', 'Pre-suspend', 'Pre-deregistered', 'Idle'];
    
    const statusIdx = Number(data.Status);
    const chargingIdx = Number(data.ChargingType);
    const profileId = Number(data.UserProfileID);

    let speed = '';
    let isDisconnected = false;

    if (profileId === 34) {
      speed = 'Financially Disconnected';
      isDisconnected = true;
    } else if (profileId >= 1024) {
      speed = `${(profileId / 1024).toFixed(0)} Mbps`;
    } else {
      speed = `${profileId} Kbps`;
    }

    return {
      ...data,
      fullUsername,
      password,
      mappedChargingType: chargingTypes[chargingIdx] || 'Unknown',
      mappedStatus: statuses[statusIdx] || 'Unknown',
      mappedSpeed: speed,
      isFinanciallyDisconnected: isDisconnected
    };
  }, []);

  const login = async (username: string, password: string, remember: boolean = false) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await authService.login(username, password);
      if (typeof result === 'string') {
        setError('Invalid username or password');
        setIsLoading(false);
        return false;
      }

      const userData = mapUserData(result, username, password);
      setUser(userData);

      if (remember) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ 
          username, 
          password, 
          subscriberId: result.SubscriberID,
          userProfileID: result.UserProfileID
        }));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }

      setIsLoading(false);
      return true;
    } catch (err) {
      setError('An error occurred during login');
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  useEffect(() => {
    const autoLogin = async () => {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          const { username, password } = JSON.parse(stored);
          await login(username, password, true);
        } catch (e) {
          localStorage.removeItem(STORAGE_KEY);
        }
      }
      setIsLoading(false);
    };

    autoLogin();
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, error, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
