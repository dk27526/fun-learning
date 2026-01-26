export type TPushToken = {
  id: string;
  userId?: string; // Optional - can store tokens by user ID
  deviceId?: string; // Optional - can store tokens by device ID
  token: string; // The actual push notification token
  platform: 'ios' | 'android' | 'web';
  isActive?: boolean;
  lastUsed?: Date;
  deviceInfo?: {
    deviceName?: string;
    deviceModel?: string;
    osVersion?: string;
    appVersion?: string;
    [key: string]: any;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

export type TPushTokenCreate = {
  userId?: string;
  deviceId?: string;
  token: string;
  platform: 'ios' | 'android' | 'web';
  deviceInfo?: {
    deviceName?: string;
    deviceModel?: string;
    osVersion?: string;
    appVersion?: string;
    [key: string]: any;
  };
}

export type TPushTokenUpdate = {
  token?: string;
  platform?: 'ios' | 'android' | 'web';
  isActive?: boolean;
  deviceInfo?: {
    deviceName?: string;
    deviceModel?: string;
    osVersion?: string;
    appVersion?: string;
    [key: string]: any;
  };
}
