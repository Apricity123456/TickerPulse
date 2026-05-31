"use client";

import Link from "next/link";
import AICritique from "@/components/AICritique";
import FinancialTable from "@/components/FinancialTable";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import MetricCard from "@/components/MetricCard";
import NewsList from "@/components/NewsList";
import RevenueChart from "@/components/RevenueChart";
import { useLanguage } from "@/context/LanguageContext";
import { formatCurrency, formatPercent } from "@/lib/formatters";
import type { StockOverview } from "@/types/stock";

type StockDetailsProps = {
  stock: StockOverview;
};

export default function StockDetails({ stock }: StockDetailsProps) {
  const { t } = useLanguage();
  const isPositive = stock.changePercent >= 0;
  const sourceLabel = stock.source === "yahoo" ? t("common.live") : t("common.fallback");

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link className="text-sm font-medium text-accent hover:underline" href="/">
            {t("common.backToDashboard")}
          </Link>
          <LanguageSwitcher />
        </div>

        <header className="mt-8 border-b border-slate-200 pb-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-4xl font-semibold text-ink">{stock.ticker}</h1>
                <span className="rounded-full border border-slate-300 px-3 py-1 text-sm text-muted">
                  {stock.exchange}
                </span>
                <span className="rounded-full border border-slate-300 px-3 py-1 text-sm text-muted">
                  {t("common.source")}: {sourceLabel}
                </span>
              </div>
              <p className="mt-3 text-xl text-muted">{stock.companyName}</p>
            </div>

            <div className="text-left md:text-right">
              <p className="text-3xl font-semibold text-ink">
                {formatCurrency(stock.price, stock.currency)}
              </p>
              <p className={isPositive ? "text-sm text-emerald-700" : "text-sm text-red-700"}>
                {formatPercent(stock.changePercent)}
              </p>
            </div>
          </div>
        </header>

        <section className="grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {stock.metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </section>

        <section className="pb-8">
          <AICritique
            companyName={stock.companyName}
            financials={stock.financials}
            metrics={stock.metrics}
            ticker={stock.ticker}
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-lg border border-slate-200 p-5">
            <div className="mb-5">
              <h2 className="text-xl font-semibold text-ink">{t("chart.title")}</h2>
              <p className="mt-1 text-sm text-muted">{t("chart.subtitle")}</p>
            </div>
            <RevenueChart data={stock.financials} />
          </div>

          <NewsList companyName={stock.companyName} items={stock.news} ticker={stock.ticker} />
        </section>

        <section className="py-8">
          <FinancialTable currency={stock.currency} data={stock.financials} />
        </section>
      </div>
    </main>
  );
}
