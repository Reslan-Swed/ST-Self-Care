/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AccumulateInfo {
  RatingMode: number;
  RatingPeriodType: number;
  MonthAccuBeginTime: string;
  MonthAccuEndTime: string;
  MonthAccuDuration: number;
  MonthAccuVolume: number;
  PeriodAccuBeginTime: string;
  PeriodAccuEndTime: string;
  PeriodAccuDuration: number;
  PeriodAccuVolume: number;
  ReMonthAccuBeginTime: string;
  ReMonthAccuEndTime: string;
  ReMonthAccuDuration: number;
  ReMonthAccuVolume: number;
}

export interface ProductResponse {
  ProductID: string;
  ProductName: string;
  RatingMode: number;
  MaxServiceUsage: number;
  FreeTime: number;
  FreeVolume: number;
  FreeAuthTimes: number;
  EffTime: string;
  ExpTime: string;
  LocRestrictType: number;
  OnlineSessionNum: number;
  AccumulateInfo: AccumulateInfo;
}

export interface PlanData {
  id: string;
  name: string;
  speed: string;
  totalVolume: number; // MB, -1 for unlimited
  remainingVolume: number; // MB, -1 for unlimited
  activationDate: Date;
  expiryDate: Date;
  status: 'Active' | 'Inactive';
  percentage: number;
}
