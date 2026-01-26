
export type TUserType = 'guess' | 'admin' | 'user' | 'reseller';

export type TSubscription = {
  isActive: boolean;
  packageIdentifier?: string;
  productIdentifier?: string;
  planType: 'free' | 'plus' | 'pro';
  purchaseDate?: Date;
  expirationDate?: Date;
  customerInfo?: string;
  activeSubscriptions?: string[];
  transactionId?: string;
  originalTransactionId?: string;
  environment?: string;
  store?: string;
  billingIssue?: boolean;
  billingIssueDate?: Date;
  deactivatedAt?: Date;
  deactivationReason?: string;
  changedAt?: Date;
  lastVerified?: Date;
  lastUpdated?: Date;
  // Renewal tracking
  nextRenewalDate?: Date;
  renewalPeriod?: 'weekly' | 'monthly' | 'yearly';
  autoRenew?: boolean;
  isCancelled?: boolean;
  cancellationDate?: Date;
  gracePeriodEndsAt?: Date;
  // Credit addition tracking to prevent duplicates
  subscriptionCreditAddedAt?: Date;
  // RevenueCat specific data
  revenueCatData?: {
    originalAppUserId?: string;
    firstSeen?: string;
    originalPurchaseDate?: string;
    managementUrl?: string;
    allPurchaseDates?: { [key: string]: string };
    latestExpirationDate?: string;
  };
}

export type TUser = {
  id: string;
  phone?: string;
  email: string;
  password: string;
  role: 'admin' | 'manager' | 'sub-manager' | 'member';
  isActive?: boolean;
  firstName?: string;
  lastName?: string;
  data?: {
    imageUrl?: string;
    addressLine1?: string;
    addressLine2?: string;
    town?: string;
    country?: string;
    postCode?: string;
    walletBalance?: number;
    subscription?: TSubscription;
    [key: string]: any;
  };
  firebaseUid?: string;
  createdAt?: Date;
  updatedAt?: Date;
  plan?: 'free' | 'plus' | 'pro';
  credit?: number;
}

export type TUserEditorImage = {
  id: string;
  userId: string;
  images: string[];
}
