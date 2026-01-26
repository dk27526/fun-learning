export type TDevice = {
  id: string;
  deviceId: string;
  userId?: string;
  deviceInfo?: any;
  credit?: number;
  // db fields
  createdAt?: string;
  updatedAt?: string;
}
