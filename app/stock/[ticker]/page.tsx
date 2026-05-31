import StockDetails from "@/components/StockDetails";
import { yahooFinancialProvider } from "@/lib/providers/yahoo";
import type { StockOverview } from "@/types/stock";

type StockPageProps = {
  params: Promise<{
    ticker: string;
  }>;
};

async function getStock(ticker: string): Promise<StockOverview> {
  return yahooFinancialProvider.getStockOverview(ticker);
}

export default async function StockPage({ params }: StockPageProps) {
  const { ticker } = await params;
  const stock = await getStock(ticker.toUpperCase());
  return <StockDetails stock={stock} />;
}
