export type AssetCategory =
  | 'cash'
  | 'stock'
  | 'crypto'
  | 'real_estate'
  | 'fund'
  | 'bond'
  | 'other';

export interface Asset {
  id: string;
  name: string;
  category: AssetCategory;
  amount: number;
  currency: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export interface HistoryEntry {
  id: string;
  date: string;
  totalTWD: number;
  snapshot: Asset[];
}

export const CATEGORY_LABELS: Record<AssetCategory, string> = {
  cash: '現金',
  stock: '股票',
  crypto: '加密貨幣',
  real_estate: '不動產',
  fund: '基金',
  bond: '債券',
  other: '其他',
};

export const CATEGORY_COLORS: Record<AssetCategory, string> = {
  cash: '#4ade80',
  stock: '#60a5fa',
  crypto: '#f59e0b',
  real_estate: '#a78bfa',
  fund: '#34d399',
  bond: '#f87171',
  other: '#94a3b8',
};

export const CURRENCIES = ['TWD', 'USD', 'EUR', 'JPY', 'BTC', 'ETH'];

export const EXCHANGE_RATES: Record<string, number> = {
  TWD: 1,
  USD: 31.5,
  EUR: 34.8,
  JPY: 0.21,
  BTC: 2900000,
  ETH: 110000,
};
