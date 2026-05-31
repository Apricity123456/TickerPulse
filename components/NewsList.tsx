"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { StockNewsItem } from "@/types/stock";

type NewsListProps = {
  companyName: string;
  items: StockNewsItem[];
  ticker: string;
};

function formatDate(value: string | undefined, locale: string) {
  if (!value) {
    return "";
  }

  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function buildLocalNews(ticker: string, companyName: string): StockNewsItem[] {
  return [
    {
      id: `${ticker}-component-local-earnings`,
      title: `${companyName} investors are watching earnings quality and margin direction`,
      publisher: "TickerPulse Brief",
      link: `https://finance.yahoo.com/quote/${encodeURIComponent(ticker)}/news`,
      summary:
        "Live news was not available from the provider, so this local brief keeps the page populated with a relevant research prompt.",
    },
    {
      id: `${ticker}-component-local-valuation`,
      title: `${ticker} valuation depends on whether growth can support its earnings multiple`,
      publisher: "TickerPulse Brief",
      link: `https://finance.yahoo.com/quote/${encodeURIComponent(ticker)}/analysis`,
      summary:
        "Compare the revenue trend, net income trend, and current valuation before drawing conclusions from one metric alone.",
    },
    {
      id: `${ticker}-component-local-filings`,
      title: `${companyName} filings and guidance remain the next data checkpoints`,
      publisher: "TickerPulse Brief",
      link: `https://finance.yahoo.com/quote/${encodeURIComponent(ticker)}/profile`,
      summary:
        "The next iteration should connect SEC filings and management commentary to this dashboard.",
    },
  ];
}

export default function NewsList({ companyName, items, ticker }: NewsListProps) {
  const { locale, t } = useLanguage();
  const safeItems = items.length > 0 ? items : buildLocalNews(ticker, companyName);

  return (
    <aside className="rounded-lg border border-slate-200 p-5">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-ink">{t("news.title")}</h2>
        <p className="mt-1 text-sm text-muted">{t("news.subtitle")}</p>
        <p className="mt-2 text-xs font-medium text-amber-700">{t("news.englishOnly")}</p>
      </div>

      <div className="space-y-4">
        {safeItems.slice(0, 5).map((item) => (
          <article
            key={item.id}
            className="border-t border-slate-200 pt-4 first:border-t-0 first:pt-0"
          >
            <a
              className="block text-sm font-semibold leading-6 text-ink hover:text-accent"
              href={item.link}
              rel="noreferrer"
              target="_blank"
            >
              {item.title}
            </a>
            <div className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-xs text-muted">
              {item.publisher ? <span>{item.publisher}</span> : null}
              {item.publishedAt ? <span>{formatDate(item.publishedAt, locale)}</span> : null}
            </div>
            {item.summary ? (
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{item.summary}</p>
            ) : null}
          </article>
        ))}
      </div>
    </aside>
  );
}
