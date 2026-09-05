/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import axios from 'axios';
import { LoginResponse } from '../types/auth';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://syriantelecom.com.sy';
const IS_DEV_MODE = import.meta.env.VITE_DEV_MODE === 'true';

export const authService = {
  async login(username: string, password: string): Promise<LoginResponse | string> {
    if (IS_DEV_MODE) {
      console.log('Dev mode enabled: Using mocked login response');
      const { MOCK_LOGIN_RESPONSE } = await import('../mocks/auth.mock');
      
      await new Promise(resolve => setTimeout(resolve, 800));

      const normalizedUser = username.trim().toLowerCase();
      
      // Allow specific test user or any user ending with @tarassul.sy in dev mode
      if ((normalizedUser === 'test@tarassul.sy' && password === 'password123') || 
          (normalizedUser.endsWith('@tarassul.sy') && password)) {
        return MOCK_LOGIN_RESPONSE;
      }
      return 'NOTOK';
    }

    // Extract username without 'tarassul.sy' suffix but keep '@'
    let processedUsername = username.trim();
    if (processedUsername.includes('@')) {
      processedUsername = processedUsername.split('@')[0] + '@';
    } else {
      processedUsername = processedUsername + '@';
    }

    const rawParams = `F_ID=1&userName=${processedUsername}&userPswd=${password}&LangCo=1&isWeb=1`;

    try {
      const targetUrl = `${API_BASE_URL}/Sync/selfPortal.php`;
      const response = await axios.post(targetUrl, rawParams, {
        params: {
          F_ID: '1',
          userName: processedUsername,
          userPswd: password,
          LangCo: '1',
          isWeb: '1'
        },
        paramsSerializer: (params) => {
          return Object.entries(params)
            .map(([key, value]) => `${key}=${encodeURIComponent(String(value)).replace(/%40/g, '@')}`)
            .join('&');
        },
        headers: {
          'Accept': 'application/json, text/javascript, */*; q=0.01',
          'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8',
        }
      });

      // The response could be the "NOTOK" string or the JSON object
      const data = response.data;
      
      if (typeof data === 'string' && data.trim() === 'NOTOK') {
        return 'NOTOK';
      }

      if (data && data.SubscriberID) {
        return data as LoginResponse;
      }

      return 'NOTOK';
    } catch (error) {
      console.error('Login error:', error);
      return 'NOTOK';
    }
  }
};
