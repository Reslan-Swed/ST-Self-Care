/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LoginResponse {
  SubscriberID: string;
  SubscriberIDType: number;
  PermittedANTYpe: number;
  AccessPolicyID: number;
  ChargingType: string; // "1"
  MaxSessNumber: number;
  EffectTime: string; // yyyyMMddhhmmss
  ExpireTime: string; // yyyyMMddhhmmss
  BindingUEMode: number;
  RoamingLevel: number;
  HWIDType: number;
  MSType: number;
  LimitedAccessLocation: number;
  NASInfoBindingType: number;
  Status: number; // 0-4
  HasFramedRouteList: number;
  FirstUseTime: string;
  UserProfileID: number; // 2
  LastUseEndTime: string;
  ContactTeleNo: string;
  IPAddress: string;
  VtpServerDate: string;
  passMd5: string;
}

export interface UserData extends LoginResponse {
  fullUsername: string;
  password?: string;
  mappedChargingType: string;
  mappedStatus: string;
  mappedSpeed: string;
  isFinanciallyDisconnected: boolean;
}
