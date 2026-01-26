import Request from '../Request.utils'
export interface IPushTokenUpsertRequestBody {
  deviceId?: string;
  deviceInfo?: {
    /**
     * Unknown Property
     */
    [x: string]: unknown;
    appVersion?: string;
    deviceModel?: string;
    deviceName?: string;
    osVersion?: string;
  };
  platform: 'ios' | 'android' | 'web';
  token: string;
  userId?: string;
}
export interface IPushTokenDeleteRequestBody {
  deviceId?: string;
  platform?: 'ios' | 'android' | 'web';
  userId?: string;
}


class PushTokenAPI {
  pushTokenUpsert = async (body: IPushTokenUpsertRequestBody) => {
    const res = await Request.call('/api/push-tokens/upsert', 'POST', undefined, undefined, body, );
    return res;
  }
  pushTokenDelete = async (body: IPushTokenDeleteRequestBody) => {
    const res = await Request.call('/api/push-tokens/delete', 'POST', undefined, undefined, body, );
    return res;
  }
}
export default new PushTokenAPI()