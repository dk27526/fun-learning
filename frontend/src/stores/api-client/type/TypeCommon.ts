export interface InstrumentInfo {
  symbol: string;
  contractType: string;
  status: string;
  baseCoin: string;
  quoteCoin: string;
  launchTime: string;
  deliveryTime: string;
  deliveryFeeRate: string;
  priceScale: string;
  leverageFilter: {
    minLeverage: string;
    maxLeverage: string;
    leverageStep: string;
  };
  priceFilter: {
    minPrice: string;
    maxPrice: string;
    tickSize: string;
  };
  lotSizeFilter: {
    maxOrderQty: string;
    minOrderQty: string;
    qtyStep: string;
    postOnlyMaxOrderQty: string;
    maxMktOrderQty: string;
    minNotionalValue: string;
  };
  unifiedMarginTrade: boolean;
  fundingInterval: number;
  settleCoin: string;
  copyTrading: string;
  upperFundingRate: string;
  lowerFundingRate: string;
  isPreListing: boolean;
  preListingInfo: null;
}
// {
//   symbol: '10000000AIDOGEUSDT',
//   contractType: 'LinearPerpetual',
//   status: 'Trading',
//   baseCoin: '10000000AIDOGE',
//   quoteCoin: 'USDT',
//   launchTime: '1709542899000',
//   deliveryTime: '0',
//   deliveryFeeRate: '',
//   priceScale: '6',
//   leverageFilter: { minLeverage: '1', maxLeverage: '12.50', leverageStep: '0.01' },
//   priceFilter: { minPrice: '0.000001', maxPrice: '1.999998', tickSize: '0.000001' },
//   lotSizeFilter: {
//     maxOrderQty: '15000000',
//     minOrderQty: '100',
//     qtyStep: '100',
//     postOnlyMaxOrderQty: '15000000',
//     maxMktOrderQty: '3000000',
//     minNotionalValue: '5'
//   },
//   unifiedMarginTrade: true,
//   fundingInterval: 480,
//   settleCoin: 'USDT',
//   copyTrading: 'none',
//   upperFundingRate: '0.03',
//   lowerFundingRate: '-0.03',
//   isPreListing: false,
//   preListingInfo: null
// }

export interface TTelegramMessage {
  id: number
  peerIdChannelId: string
  peerIdClassName: string
  date: number
  message: string
  replyToId: number
  className: string
  data?: any
}

export interface TSignal {
  id: number
  telegramMessageId: number
  symbol: string
  entryPrice: number
  stopLoss: number
  takeProfit: number
  type: string
  data?: any
}
