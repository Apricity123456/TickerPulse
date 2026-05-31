export type FinancialMetric = {
  label: string;
  value: string;
  description?: string;
};

export type FinancialPeriod = {
  period: string;
  revenue: number;
  grossProfit: number;
  operatingExpense: number;
  operatingIncome: number;
  netIncome: number;
  eps: number;
};

export type StockNewsItem = {
  id: string;
  title: string;
  publisher?: string;
  link: string;
  publishedAt?: string;
  summary?: string;
};

export type StockOverview = {
  ticker: string;
  companyName: string;
  exchange: string;
  currency: string;
  price: number;
  changePercent: number;
  metrics: FinancialMetric[];
  financials: FinancialPeriod[];
  news: StockNewsItem[];
  source: "yahoo" | "fallback";
  updatedAt: string;
};
