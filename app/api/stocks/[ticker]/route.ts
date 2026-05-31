import { NextResponse } from "next/server";
import { yahooFinancialProvider } from "@/lib/providers/yahoo";

type RouteContext = {
  params: Promise<{
    ticker: string;
  }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { ticker } = await context.params;
    const normalizedTicker = ticker.trim().toUpperCase();

    if (!/^[A-Z.-]{1,10}$/.test(normalizedTicker)) {
      return NextResponse.json(
        { error: "Ticker must be 1-10 letters, dots, or dashes." },
        { status: 400 },
      );
    }

    const overview = await yahooFinancialProvider.getStockOverview(normalizedTicker);

    return NextResponse.json(overview, {
      headers: {
        "Cache-Control": "s-maxage=900, stale-while-revalidate=3600",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to load stock data." },
      { status: 500 },
    );
  }
}
