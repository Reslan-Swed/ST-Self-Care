/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import axios from 'axios';
import { ProductResponse, PlanData } from '../types/usage';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://syriantelecom.com.sy';
const IS_DEV_MODE = import.meta.env.VITE_DEV_MODE === 'true';

export const parseSTDate = (dateStr: string): Date => {
  if (!dateStr || dateStr.length < 14) return new Date();
  
  const year = parseInt(dateStr.substring(0, 4));
  const month = parseInt(dateStr.substring(4, 6)) - 1;
  const day = parseInt(dateStr.substring(6, 8));
  const hour = parseInt(dateStr.substring(8, 10));
  const minute = parseInt(dateStr.substring(10, 12));
  const second = parseInt(dateStr.substring(12, 14));
  
  return new Date(year, month, day, hour, minute, second);
};

export const usageService = {
  async getActiveBundles(username: string, password: string): Promise<PlanData[]> {
    if (IS_DEV_MODE) {
      const { MOCK_BUNDLES } = await import('../mocks/usage.mock');
      return this.transformBundles(MOCK_BUNDLES);
    }

    // Extract username without 'tarassul.sy' suffix and append '@'
    let processedUsername = username.trim();
    if (processedUsername.includes('@')) {
      processedUsername = processedUsername.split('@')[0] + '@';
    } else {
      processedUsername = processedUsername + '@';
    }

    const rawParams = `F_ID=3&userName=${processedUsername}&userPswd=${password}&LangCo=1`;

    try {
      const targetUrl = `${API_BASE_URL}/Sync/selfPortal.php`;
      const response = await axios.post(targetUrl, rawParams, {
        params: {
          F_ID: '3',
          userName: processedUsername,
          userPswd: password,
          LangCo: '1'
        },
        paramsSerializer: (params) => {
          return Object.entries(params)
            .map(([key, value]) => `${key}=${encodeURIComponent(String(value)).replace(/%40/g, '@')}`)
            .join('&');
        },
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/61.0.3163.100 Safari/537.36',
          'Accept': 'application/json, text/javascript, */*; q=0.01',
          'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8'
        }
      });

      const data = response.data;

      if (typeof data === 'string') {
        const trimmed = data.trim();
        if (trimmed === 'NOTOK' || trimmed === 'noProducts') {
          return [];
        }
      }

      if (Array.isArray(data)) {
        return this.transformBundles(data);
      }

      return [];
    } catch (error) {
      console.error('Usage Fetch Error:', error);
      return [];
    }
  },

  transformBundles(products: ProductResponse[]): PlanData[] {
    return products.map(p => {
      const totalVolume = p.MaxServiceUsage; // in MB
      const remainingVolume = totalVolume === -1 ? -1 : Math.round(100 * p.FreeVolume / 1024) / 100;
      
      const now = new Date();
      const effTime = parseSTDate(p.EffTime);
      const expTime = parseSTDate(p.ExpTime);
      
      const activationDate = effTime < now ? parseSTDate(p.AccumulateInfo.MonthAccuBeginTime) : effTime;
      const expiryDate = expTime > now ? expTime : parseSTDate(p.AccumulateInfo.MonthAccuEndTime);

      let percentage = 0;
      if (totalVolume === -1) {
        percentage = 100;
      } else if (totalVolume > 0) {
        percentage = (remainingVolume / totalVolume) * 100;
      }

      return {
        id: p.ProductID,
        name: p.ProductName,
        speed: `${parseInt(p.ProductID) > 1024 ? (parseInt(p.ProductID) / 1024).toFixed(0) + ' Mbps' : p.ProductID + ' Kbps'}`,
        totalVolume,
        remainingVolume,
        activationDate,
        expiryDate,
        status: totalVolume !== 0 ? 'Active' : 'Inactive',
        percentage: Math.min(100, Math.max(0, percentage))
      };
    });
  }
};
