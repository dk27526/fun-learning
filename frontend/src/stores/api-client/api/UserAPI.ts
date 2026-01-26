import Request from '../Request.utils'
export interface ILoginRequestBody {
  email: string;
  password: string;
}
export interface IRegisterRequestBody {
  __key?: string;
  addressLine1?: string;
  addressLine2?: string;
  country?: string;
  email: string;
  firstName?: string;
  imageUrl?: string;
  lastName?: string;
  otherData?: any;
  password: string;
  phone: string;
  postCode?: string;
  role: 'admin' | 'manager' | 'sub-manager' | 'member';
  town?: string;
}
export interface ISocialLoginRequestBody {
  accessToken?: string;
  idToken?: string;
  identityToken?: string;
  provider: 'google' | 'facebook' | 'apple';
  user?: object;
}
export interface IGetUploadPresignedUrlRequestBody {
  contentType: string;
  serverSidePath: string;
}
export interface IGetDetailUserRequestQuery {
  userId: string;
}
export interface IUpdateProfileRequestBody {
  accountName?: string;
  addressLine1?: string;
  addressLine2?: string;
  country?: string;
  email?: string;
  firstName?: string;
  imageUrl?: string;
  lastName?: string;
  otherData?: any;
  password?: string;
  phone?: string;
  postCode?: string;
  town?: string;
}
export interface IForgotPasswordRequestBody {
  email: string;
}
export interface IResetPasswordRequestBody {
  code: string;
  newPassword: string;
}
export interface IVerifyForgotPasswordRequestBody {
  code: string;
}
export interface IListRequestQuery {
  keyword?: string;
  limit: number;
  offset: number;
  plan?: 'free' | 'plus' | 'pro' | '';
  sortField: string;
  sortOrder: string;
}
export interface IUpdateRequestBody {
  addressLine1?: string;
  addressLine2?: string;
  country?: string;
  email?: string;
  firstName?: string;
  imageUrl?: string;
  lastName?: string;
  otherData?: any;
  password?: string;
  postCode?: string;
  role?: 'admin' | 'manager' | 'sub-manager' | 'member';
  town?: string;
}
export interface IUpdateRequestParams {
  id: string;
}
export interface IAddCreditRequestBody {
  amount: number;
  reason?: string;
  userId: string;
}
export interface IDeleteAccountRequestBody {
  reason?: string;
}
export interface IEnableAccountRequestBody {
  reason?: string;
  userId: string;
}
export interface IVerifySubscriptionServerRequestBody {
  forceRefresh?: boolean;
  productId?: string;
}
export interface ISyncSubscriptionRequestBody {
  userId?: string;
}
export interface IUpdateSubscriptionStatusRequestBody {
  subscriptionStatus: {
    activeSubscriptions?: string[];
    entitlements?: {
      active?: {
        [pattern: string]: {
          expiresDate?: string | null;
          isActive?: boolean;
          productIdentifier?: string;
          purchaseDate?: string;
        };
      };
    };
    isActive: boolean;
    latestExpirationDate?: string | null;
  };
}
export interface IGetSubscriptionRenewalRequestQuery {
  userId?: string;
}


class UserAPI {
  login = async (body: ILoginRequestBody) => {
    const res = await Request.call('/api/users/login', 'POST', undefined, undefined, body, );
    if (res.data.data && res.data.data.token) Request.setToken(res.data.data.token)
    return res;
  }
  logout = async () => {
    const res = await Request.call('/api/users/logout', 'POST', undefined, undefined, undefined, );
    Request.setToken('')
    return res;
  }
  register = async (body: IRegisterRequestBody) => {
    const res = await Request.call('/api/users/register', 'POST', undefined, undefined, body, );
    return res;
  }
  socialLogin = async (body: ISocialLoginRequestBody) => {
    const res = await Request.call('/api/users/social-login', 'POST', undefined, undefined, body, );
    if (res.data.data && res.data.data.token) Request.setToken(res.data.data.token)
    return res;
  }
  me = async () => {
    const res = await Request.call('/api/users/me', 'GET', undefined, undefined, undefined, );
    return res;
  }
  getUploadPresignedUrl = async (body: IGetUploadPresignedUrlRequestBody) => {
    const res = await Request.call('/api/users/me/get-upload-url', 'POST', undefined, undefined, body, );
    return res;
  }
  getDetailUser = async (query: IGetDetailUserRequestQuery) => {
    const res = await Request.call('/api/user/detail', 'GET', undefined, query, undefined, );
    return res;
  }
  updateProfile = async (body: IUpdateProfileRequestBody) => {
    const res = await Request.call('/api/users/me/profile', 'POST', undefined, undefined, body, );
    return res;
  }
  forgotPassword = async (body: IForgotPasswordRequestBody) => {
    const res = await Request.call('/api/users/forgot-password', 'POST', undefined, undefined, body, );
    return res;
  }
  resetPassword = async (body: IResetPasswordRequestBody) => {
    const res = await Request.call('/api/users/reset-password', 'POST', undefined, undefined, body, );
    return res;
  }
  verifyForgotPassword = async (body: IVerifyForgotPasswordRequestBody) => {
    const res = await Request.call('/api/users/verify-forgot-password', 'POST', undefined, undefined, body, );
    return res;
  }
  list = async (query: IListRequestQuery) => {
    const res = await Request.call('/api/accounts', 'GET', undefined, query, undefined, );
    return res;
  }
  update = async (params: IUpdateRequestParams, body: IUpdateRequestBody) => {
    const res = await Request.call('/api/accounts/:id', 'POST', params, undefined, body, );
    return res;
  }
  addCredit = async (body: IAddCreditRequestBody) => {
    const res = await Request.call('/api/users/add-credit', 'POST', undefined, undefined, body, );
    return res;
  }
  deleteAccount = async (body: IDeleteAccountRequestBody) => {
    const res = await Request.call('/api/users/delete-account', 'POST', undefined, undefined, body, );
    return res;
  }
  enableAccount = async (body: IEnableAccountRequestBody) => {
    const res = await Request.call('/api/users/enable-account', 'POST', undefined, undefined, body, );
    return res;
  }
  verifySubscriptionServer = async (body: IVerifySubscriptionServerRequestBody) => {
    const res = await Request.call('/api/users/verify-subscription-server', 'POST', undefined, undefined, body, );
    return res;
  }
  syncSubscription = async (body: ISyncSubscriptionRequestBody) => {
    const res = await Request.call('/api/users/sync-subscription', 'POST', undefined, undefined, body, );
    return res;
  }
  updateSubscriptionStatus = async (body: IUpdateSubscriptionStatusRequestBody) => {
    const res = await Request.call('/api/users/update-subscription-status', 'POST', undefined, undefined, body, );
    return res;
  }
  getSubscriptionRenewal = async (query: IGetSubscriptionRenewalRequestQuery) => {
    const res = await Request.call('/api/users/subscription-renewal', 'GET', undefined, query, undefined, );
    return res;
  }
}
export default new UserAPI()