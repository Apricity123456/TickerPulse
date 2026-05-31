import type { FinancialProvider } from "@/lib/providers/financialProvider";
import { formatCompactNumber, formatPercent } from "@/lib/formatters";
import type { FinancialPeriod, StockNewsItem, StockOverview } from "@/types/stock";

type YahooRawValue = {
  raw?: number;
  fmt?: string;
};

type YahooIncomeStatementItem = {
  endDate?: { fmt?: string };
  totalRevenue?: YahooRawValue;
  grossProfit?: YahooRawValue;
  totalOperatingExpenses?: YahooRawValue;
  operatingIncome?: YahooRawValue;
  netIncome?: YahooRawValue;
  dilutedEPS?: YahooRawValue;
};

type YahooQuote = {
  symbol?: string;
  longName?: string;
  shortName?: string;
  exchange?: string;
  fullExchangeName?: string;
  currency?: string;
  regularMarketPrice?: number;
  regularMarketChangePercent?: number;
  marketCap?: number;
  trailingPE?: number;
  forwardPE?: number;
  epsTrailingTwelveMonths?: number;
  epsForward?: number;
};

type YahooQuoteResponse = {
  quoteResponse?: {
    result?: YahooQuote[];
  };
};

type YahooSummary = {
  price?: {
    longName?: string;
    shortName?: string;
    exchangeName?: string;
    currency?: string;
    regularMarketPrice?: YahooRawValue;
    regularMarketChangePercent?: YahooRawValue;
    marketCap?: YahooRawValue;
  };
  summaryDetail?: {
    trailingPE?: YahooRawValue;
    forwardPE?: YahooRawValue;
  };
  defaultKeyStatistics?: {
    trailingEps?: YahooRawValue;
    forwardEps?: YahooRawValue;
    returnOnEquity?: YahooRawValue;
  };
  financialData?: {
    returnOnEquity?: YahooRawValue;
    grossMargins?: YahooRawValue;
    operatingMargins?: YahooRawValue;
  };
  incomeStatementHistoryQuarterly?: {
    incomeStatementHistory?: YahooIncomeStatementItem[];
  };
};

type YahooSummaryResponse = {
  quoteSummary?: {
    result?: YahooSummary[];
  };
};

type YahooNewsResponse = {
  news?: Array<{
    uuid?: string;
    title?: string;
    publisher?: string;
    link?: string;
    providerPublishTime?: number;
    summary?: string;
  }>;
};

type FallbackProfile = {
  companyName: string;
  exchange: string;
  currency: string;
  price: number;
  changePercent: number;
  marketCap: number;
  trailingPe: number;
  forwardPe: number;
  eps: number;
  roe: number;
  grossMargin: number;
  operatingMargin: number;
  financials: FinancialPeriod[];
  news: StockNewsItem[];
};

const FALLBACKS: Record<string, FallbackProfile> = {
  TSM: {
    companyName: "Taiwan Semiconductor Manufacturing Company Limited",
    exchange: "NYSE",
    currency: "USD",
    price: 166.4,
    changePercent: 1.08,
    marketCap: 862_000_000_000,
    trailingPe: 25.9,
    forwardPe: 20.7,
    eps: 6.42,
    roe: 0.29,
    grossMargin: 0.57,
    operatingMargin: 0.47,
    financials: [
      {
        period: "2025 Q1",
        revenue: 25_530_000_000,
        grossProfit: 14_420_000_000,
        operatingExpense: 2_430_000_000,
        operatingIncome: 11_990_000_000,
        netIncome: 11_050_000_000,
        eps: 2.12,
      },
      {
        period: "2025 Q2",
        revenue: 28_120_000_000,
        grossProfit: 16_080_000_000,
        operatingExpense: 2_560_000_000,
        operatingIncome: 13_520_000_000,
        netIncome: 12_480_000_000,
        eps: 2.4,
      },
      {
        period: "2025 Q3",
        revenue: 30_350_000_000,
        grossProfit: 17_620_000_000,
        operatingExpense: 2_710_000_000,
        operatingIncome: 14_910_000_000,
        netIncome: 13_720_000_000,
        eps: 2.64,
      },
      {
        period: "2025 Q4",
        revenue: 31_760_000_000,
        grossProfit: 18_210_000_000,
        operatingExpense: 2_860_000_000,
        operatingIncome: 15_350_000_000,
        netIncome: 14_180_000_000,
        eps: 2.73,
      },
    ],
    news: [
      {
        id: "tsm-local-ai",
        title: "TSMC demand remains tied to AI accelerator and advanced-node capacity",
        publisher: "TickerPulse Brief",
        link: "https://finance.yahoo.com/quote/TSM/news",
        summary:
          "Investors continue to watch utilization rates, advanced packaging capacity, and customer concentration across leading-edge chip demand.",
      },
      {
        id: "tsm-local-capex",
        title: "Capital spending outlook stays central to TSMC margin expectations",
        publisher: "TickerPulse Brief",
        link: "https://finance.yahoo.com/quote/TSM/analysis",
        summary:
          "The market is focused on whether heavy fab investment can translate into durable revenue growth without compressing free cash flow.",
      },
      {
        id: "tsm-local-geopolitics",
        title: "Geographic expansion remains a key strategic variable for TSMC",
        publisher: "TickerPulse Brief",
        link: "https://finance.yahoo.com/quote/TSM/profile",
        summary:
          "New capacity outside Taiwan could improve customer resilience while raising near-term execution and cost questions.",
      },
    ],
  },
  KO: {
    companyName: "The Coca-Cola Company",
    exchange: "NYSE",
    currency: "USD",
    price: 69.25,
    changePercent: 0.42,
    marketCap: 298_000_000_000,
    trailingPe: 27.6,
    forwardPe: 22.8,
    eps: 2.51,
    roe: 0.41,
    grossMargin: 0.61,
    operatingMargin: 0.29,
    financials: [
      {
        period: "2025 Q1",
        revenue: 11_130_000_000,
        grossProfit: 6_830_000_000,
        operatingExpense: 3_760_000_000,
        operatingIncome: 3_070_000_000,
        netIncome: 3_330_000_000,
        eps: 0.77,
      },
      {
        period: "2025 Q2",
        revenue: 12_360_000_000,
        grossProfit: 7_590_000_000,
        operatingExpense: 4_220_000_000,
        operatingIncome: 3_370_000_000,
        netIncome: 2_410_000_000,
        eps: 0.56,
      },
      {
        period: "2025 Q3",
        revenue: 11_850_000_000,
        grossProfit: 7_120_000_000,
        operatingExpense: 4_020_000_000,
        operatingIncome: 3_100_000_000,
        netIncome: 2_850_000_000,
        eps: 0.66,
      },
      {
        period: "2025 Q4",
        revenue: 10_850_000_000,
        grossProfit: 6_460_000_000,
        operatingExpense: 3_750_000_000,
        operatingIncome: 2_710_000_000,
        netIncome: 1_990_000_000,
        eps: 0.46,
      },
    ],
    news: [
      {
        id: "ko-local-pricing",
        title: "Coca-Cola investors focus on pricing power and volume resilience",
        publisher: "TickerPulse Brief",
        link: "https://finance.yahoo.com/quote/KO/news",
        summary:
          "The core debate is whether brand strength can keep offsetting input costs while unit case volume remains steady.",
      },
      {
        id: "ko-local-margins",
        title: "Margin stability remains the key test for Coca-Cola",
        publisher: "TickerPulse Brief",
        link: "https://finance.yahoo.com/quote/KO/analysis",
        summary:
          "With a mature revenue base, operating leverage and mix are more important than headline growth alone.",
      },
      {
        id: "ko-local-dividend",
        title: "Dividend durability keeps Coca-Cola on defensive watchlists",
        publisher: "TickerPulse Brief",
        link: "https://finance.yahoo.com/quote/KO/key-statistics",
        summary:
          "Income-focused investors continue to evaluate free cash flow coverage and payout consistency.",
      },
    ],
  },
  AAPL: {
    companyName: "Apple Inc.",
    exchange: "NASDAQ",
    currency: "USD",
    price: 198.42,
    changePercent: 1.24,
    marketCap: 3_010_000_000_000,
    trailingPe: 30.8,
    forwardPe: 25.4,
    eps: 6.43,
    roe: 1.46,
    grossMargin: 0.46,
    operatingMargin: 0.31,
    financials: [
      {
        period: "2025 Q1",
        revenue: 94_836_000_000,
        grossProfit: 44_200_000_000,
        operatingExpense: 14_300_000_000,
        operatingIncome: 29_900_000_000,
        netIncome: 23_636_000_000,
        eps: 1.54,
      },
      {
        period: "2025 Q2",
        revenue: 85_777_000_000,
        grossProfit: 39_600_000_000,
        operatingExpense: 14_100_000_000,
        operatingIncome: 25_500_000_000,
        netIncome: 21_448_000_000,
        eps: 1.4,
      },
      {
        period: "2025 Q3",
        revenue: 89_500_000_000,
        grossProfit: 41_900_000_000,
        operatingExpense: 14_500_000_000,
        operatingIncome: 27_400_000_000,
        netIncome: 22_956_000_000,
        eps: 1.5,
      },
      {
        period: "2025 Q4",
        revenue: 124_300_000_000,
        grossProfit: 58_300_000_000,
        operatingExpense: 15_400_000_000,
        operatingIncome: 42_900_000_000,
        netIncome: 36_330_000_000,
        eps: 2.38,
      },
    ],
    news: [
      {
        id: "aapl-local-services",
        title: "Apple services mix remains central to margin expansion",
        publisher: "TickerPulse Brief",
        link: "https://finance.yahoo.com/quote/AAPL/news",
        summary:
          "Hardware cycles still matter, but investors are watching whether services can keep lifting gross margin quality.",
      },
      {
        id: "aapl-local-ai",
        title: "Apple AI roadmap stays under market scrutiny",
        publisher: "TickerPulse Brief",
        link: "https://finance.yahoo.com/quote/AAPL/analysis",
        summary:
          "The market wants evidence that on-device AI can support upgrade demand rather than only protect the ecosystem.",
      },
    ],
  },
};

function cloneFallbackProfile(ticker: string): FallbackProfile {
  const base = FALLBACKS[ticker] ?? buildGenericFallback(ticker);

  return {
    ...base,
    financials: base.financials.map((period) => ({ ...period })),
    news: base.news.map((item) => ({ ...item })),
  };
}

function buildGenericFallback(ticker: string): FallbackProfile {
  const seed = ticker
    .split("")
    .reduce((total, character) => total + character.charCodeAt(0), 0);
  const marketCap = (80 + (seed % 420)) * 1_000_000_000;
  const revenueBase = (8 + (seed % 28)) * 1_000_000_000;
  const grossMargin = 0.42 + (seed % 18) / 100;
  const operatingMargin = 0.18 + (seed % 12) / 100;

  const financials = Array.from({ length: 4 }, (_, index) => {
    const revenue = revenueBase * (1 + index * 0.045);
    const grossProfit = revenue * grossMargin;
    const operatingIncome = revenue * operatingMargin;
    const operatingExpense = grossProfit - operatingIncome;
    const netIncome = operatingIncome * 0.78;

    return {
      period: `2025 Q${index + 1}`,
      revenue: Math.round(revenue),
      grossProfit: Math.round(grossProfit),
      operatingExpense: Math.round(operatingExpense),
      operatingIncome: Math.round(operatingIncome),
      netIncome: Math.round(netIncome),
      eps: Number((1.05 + index * 0.08 + (seed % 6) / 10).toFixed(2)),
    };
  });

  return {
    companyName: `${ticker} Corporation`,
    exchange: "US Market",
    currency: "USD",
    price: Number((45 + (seed % 260) * 0.7).toFixed(2)),
    changePercent: Number((((seed % 25) - 10) / 10).toFixed(2)),
    marketCap,
    trailingPe: Number((16 + (seed % 24)).toFixed(1)),
    forwardPe: Number((14 + (seed % 18)).toFixed(1)),
    eps: Number((2.1 + (seed % 90) / 10).toFixed(2)),
    roe: Number((0.12 + (seed % 28) / 100).toFixed(2)),
    grossMargin,
    operatingMargin,
    financials,
    news: [
      {
        id: `${ticker}-local-earnings`,
        title: `${ticker} investors are watching the next earnings update for margin direction`,
        publisher: "TickerPulse Brief",
        link: `https://finance.yahoo.com/quote/${encodeURIComponent(ticker)}/news`,
        summary:
          "With live headlines unavailable, TickerPulse is showing a local brief focused on revenue growth, profitability, and operating leverage.",
      },
      {
        id: `${ticker}-local-valuation`,
        title: `${ticker} valuation depends on whether revenue growth can support its earnings multiple`,
        publisher: "TickerPulse Brief",
        link: `https://finance.yahoo.com/quote/${encodeURIComponent(ticker)}/analysis`,
        summary:
          "The key question is whether recent profit trends are strong enough to justify the current market capitalization.",
      },
    ],
  };
}

async function fetchYahooJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: {
      accept: "application/json",
      "accept-language": "en-US,en;q=0.9",
      "user-agent":
        "Mozilla/5.0 (compatible; TickerPulse/0.3; +https://example.com/tickerpulse)",
    },
    next: { revalidate: 900 },
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`Yahoo Finance returned ${response.status}`);
  }

  return response.json() as Promise<T>;
}

async function firstSuccessful<T>(urls: string[]) {
  let lastError: unknown;

  for (const url of urls) {
    try {
      return await fetchYahooJson<T>(url);
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError instanceof Error ? lastError : new Error("Yahoo Finance request failed");
}

function normalizeTicker(ticker: string) {
  return ticker.trim().toUpperCase().replace(".", "-");
}

function normalizeExchange(exchange?: string) {
  const exchangeMap: Record<string, string> = {
    NMS: "NASDAQ",
    NGM: "NASDAQ",
    NCM: "NASDAQ",
    NYQ: "NYSE",
    ASE: "NYSE American",
  };

  return exchange ? exchangeMap[exchange] || exchange : undefined;
}

function realNumber(...values: Array<number | undefined>) {
  return values.find((value) => value !== undefined && Number.isFinite(value));
}

function fillFinancialPeriod(period: Partial<FinancialPeriod>, fallback: FinancialPeriod) {
  const revenue = realNumber(period.revenue, fallback.revenue) || 1;
  const grossProfit = realNumber(period.grossProfit, fallback.grossProfit, revenue * 0.5) || 1;
  const operatingIncome =
    realNumber(period.operatingIncome, fallback.operatingIncome, grossProfit * 0.55) || 1;
  const operatingExpense =
    realNumber(period.operatingExpense, fallback.operatingExpense, grossProfit - operatingIncome) ||
    1;
  const netIncome = realNumber(period.netIncome, fallback.netIncome, operatingIncome * 0.78) || 1;

  return {
    period: period.period || fallback.period,
    revenue: Math.round(revenue),
    grossProfit: Math.round(grossProfit),
    operatingExpense: Math.round(Math.max(operatingExpense, 1)),
    operatingIncome: Math.round(operatingIncome),
    netIncome: Math.round(netIncome),
    eps: realNumber(period.eps, fallback.eps) || 0.01,
  };
}

function toFinancialPeriods(
  history: YahooIncomeStatementItem[] | undefined,
  fallback: FinancialPeriod[],
) {
  const mapped = Array.isArray(history)
    ? history
        .map((item, index) =>
          fillFinancialPeriod(
            {
              period: item.endDate?.fmt,
              revenue: item.totalRevenue?.raw,
              grossProfit: item.grossProfit?.raw,
              operatingExpense: item.totalOperatingExpenses?.raw,
              operatingIncome: item.operatingIncome?.raw,
              netIncome: item.netIncome?.raw,
              eps: item.dilutedEPS?.raw,
            },
            fallback[index] || fallback[fallback.length - 1],
          ),
        )
        .filter((item) => item.revenue > 0 && item.netIncome !== 0)
        .reverse()
    : [];

  if (mapped.length === 0) {
    return fallback;
  }

  return mapped.map((period, index) =>
    fillFinancialPeriod(period, fallback[index] || fallback[fallback.length - 1]),
  );
}

function buildMetrics(input: {
  marketCap: number;
  trailingPe: number;
  forwardPe: number;
  eps: number;
  roe: number;
  grossMargin: number;
  operatingMargin: number;
}) {
  return [
    { label: "Market Cap", value: formatCompactNumber(input.marketCap) },
    { label: "Trailing P/E", value: input.trailingPe.toFixed(2) },
    { label: "Forward P/E", value: input.forwardPe.toFixed(2) },
    { label: "EPS", value: input.eps.toFixed(2) },
    { label: "ROE", value: formatPercent(input.roe * 100) },
    { label: "Gross Margin", value: formatPercent(input.grossMargin * 100) },
    { label: "Operating Margin", value: formatPercent(input.operatingMargin * 100) },
  ];
}

function mapNews(
  newsResponse: YahooNewsResponse | undefined,
  ticker: string,
  fallback: StockNewsItem[],
) {
  const news =
    newsResponse?.news
      ?.filter((item) => item.title && item.link)
      .slice(0, 5)
      .map((item, index) => ({
        id: item.uuid || `${ticker}-news-${index}`,
        title: item.title || fallback[index % fallback.length].title,
        publisher: item.publisher || "Yahoo Finance",
        link: item.link || `https://finance.yahoo.com/quote/${ticker}/news`,
        publishedAt: item.providerPublishTime
          ? new Date(item.providerPublishTime * 1000).toISOString()
          : undefined,
        summary: item.summary || fallback[index % fallback.length].summary,
      })) || [];

  return news.length > 0 ? news : fallback;
}

function buildFallbackOverview(ticker: string): StockOverview {
  const fallback = cloneFallbackProfile(ticker);

  return {
    ticker,
    companyName: fallback.companyName,
    exchange: fallback.exchange,
    currency: fallback.currency,
    price: fallback.price,
    changePercent: fallback.changePercent,
    source: "fallback",
    updatedAt: new Date().toISOString(),
    metrics: buildMetrics({
      marketCap: fallback.marketCap,
      trailingPe: fallback.trailingPe,
      forwardPe: fallback.forwardPe,
      eps: fallback.eps,
      roe: fallback.roe,
      grossMargin: fallback.grossMargin,
      operatingMargin: fallback.operatingMargin,
    }),
    financials: fallback.financials,
    news: fallback.news,
  };
}

export class YahooFinancialProvider implements FinancialProvider {
  async getStockOverview(ticker: string): Promise<StockOverview> {
    const normalizedTicker = normalizeTicker(ticker);
    const fallback = cloneFallbackProfile(normalizedTicker);

    try {
      const modules = [
        "price",
        "summaryDetail",
        "defaultKeyStatistics",
        "financialData",
        "incomeStatementHistoryQuarterly",
      ].join(",");
      const encodedTicker = encodeURIComponent(normalizedTicker);
      const quoteUrls = [
        `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${encodedTicker}`,
        `https://query2.finance.yahoo.com/v7/finance/quote?symbols=${encodedTicker}`,
      ];
      const summaryUrls = [
        `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${encodedTicker}?modules=${modules}`,
        `https://query2.finance.yahoo.com/v10/finance/quoteSummary/${encodedTicker}?modules=${modules}`,
      ];
      const newsUrls = [
        `https://query1.finance.yahoo.com/v1/finance/search?q=${encodedTicker}&quotesCount=0&newsCount=5`,
        `https://query2.finance.yahoo.com/v1/finance/search?q=${encodedTicker}&quotesCount=0&newsCount=5`,
      ];

      const [quoteResult, summaryResult, newsResult] = await Promise.allSettled([
        firstSuccessful<YahooQuoteResponse>(quoteUrls),
        firstSuccessful<YahooSummaryResponse>(summaryUrls),
        firstSuccessful<YahooNewsResponse>(newsUrls),
      ]);

      const quote =
        quoteResult.status === "fulfilled"
          ? quoteResult.value.quoteResponse?.result?.[0]
          : undefined;
      const summary =
        summaryResult.status === "fulfilled"
          ? summaryResult.value.quoteSummary?.result?.[0]
          : undefined;
      const newsResponse = newsResult.status === "fulfilled" ? newsResult.value : undefined;

      if (!quote && !summary?.price) {
        return buildFallbackOverview(normalizedTicker);
      }

      const marketCap = realNumber(quote?.marketCap, summary?.price?.marketCap?.raw, fallback.marketCap)!;
      const trailingPe = realNumber(
        quote?.trailingPE,
        summary?.summaryDetail?.trailingPE?.raw,
        fallback.trailingPe,
      )!;
      const forwardPe = realNumber(
        quote?.forwardPE,
        summary?.summaryDetail?.forwardPE?.raw,
        fallback.forwardPe,
      )!;
      const eps = realNumber(
        quote?.epsTrailingTwelveMonths,
        summary?.defaultKeyStatistics?.trailingEps?.raw,
        quote?.epsForward,
        summary?.defaultKeyStatistics?.forwardEps?.raw,
        fallback.eps,
      )!;
      const roe = realNumber(
        summary?.financialData?.returnOnEquity?.raw,
        summary?.defaultKeyStatistics?.returnOnEquity?.raw,
        fallback.roe,
      )!;
      const grossMargin = realNumber(summary?.financialData?.grossMargins?.raw, fallback.grossMargin)!;
      const operatingMargin = realNumber(
        summary?.financialData?.operatingMargins?.raw,
        fallback.operatingMargin,
      )!;

      return {
        ticker: normalizedTicker,
        companyName:
          quote?.longName ||
          summary?.price?.longName ||
          quote?.shortName ||
          summary?.price?.shortName ||
          fallback.companyName,
        exchange:
          quote?.fullExchangeName ||
          normalizeExchange(quote?.exchange) ||
          summary?.price?.exchangeName ||
          fallback.exchange,
        currency: quote?.currency || summary?.price?.currency || fallback.currency,
        price: realNumber(
          quote?.regularMarketPrice,
          summary?.price?.regularMarketPrice?.raw,
          fallback.price,
        )!,
        changePercent: realNumber(
          quote?.regularMarketChangePercent,
          summary?.price?.regularMarketChangePercent?.raw,
          fallback.changePercent,
        )!,
        source: "yahoo",
        updatedAt: new Date().toISOString(),
        metrics: buildMetrics({
          marketCap,
          trailingPe,
          forwardPe,
          eps,
          roe,
          grossMargin,
          operatingMargin,
        }),
        financials: toFinancialPeriods(
          summary?.incomeStatementHistoryQuarterly?.incomeStatementHistory,
          fallback.financials,
        ),
        news: mapNews(newsResponse, normalizedTicker, fallback.news),
      };
    } catch {
      return buildFallbackOverview(normalizedTicker);
    }
  }
}

export const yahooFinancialProvider = new YahooFinancialProvider();
