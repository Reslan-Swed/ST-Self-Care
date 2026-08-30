/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LoginResponse } from '../types/auth';

export const MOCK_LOGIN_RESPONSE: LoginResponse = {
  SubscriberID: '123456',
  SubscriberIDType: 1,
  PermittedANTYpe: 1,
  AccessPolicyID: 1,
  ChargingType: '1',
  MaxSessNumber: 1,
  EffectTime: '20240101000000',
  ExpireTime: '20261231235959',
  BindingUEMode: 0,
  RoamingLevel: 0,
  HWIDType: 0,
  MSType: 0,
  LimitedAccessLocation: 0,
  NASInfoBindingType: 0,
  Status: 0,
  HasFramedRouteList: 0,
  FirstUseTime: '20240101000000',
  UserProfileID: 2048,
  LastUseEndTime: '20240830120000',
  ContactTeleNo: '01122233344',
  IPAddress: '192.168.100.45',
  VtpServerDate: '20240830120000',
  passMd5: ''
};
