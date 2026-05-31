import type { StockOverview } from "@/types/stock";

export interface FinancialProvider {
  getStockOverview(ticker: string): Promise<StockOverview>;
}
