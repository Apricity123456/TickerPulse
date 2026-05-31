"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { FinancialMetric } from "@/types/stock";

type MetricCardProps = {
  metric: FinancialMetric;
};

const METRIC_LABEL_KEYS: Record<string, string> = {
  "Market Cap": "metrics.marketCap",
  "Trailing P/E": "metrics.trailingPE",
  "Forward P/E": "metrics.forwardPE",
  EPS: "metrics.eps",
  ROE: "metrics.roe",
  "Gross Margin": "metrics.grossMargin",
  "Operating Margin": "metrics.operatingMargin",
};

export default function MetricCard({ metric }: MetricCardProps) {
  const { t } = useLanguage();
  const label = METRIC_LABEL_KEYS[metric.label]
    ? t(METRIC_LABEL_KEYS[metric.label])
    : metric.label;

  return (
    <article className="rounded-lg border border-slate-200 p-4">
      <p className="text-sm font-medium text-muted">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-ink">{metric.value}</p>
      {metric.description ? (
        <p className="mt-2 text-xs text-muted">{metric.description}</p>
      ) : null}
    </article>
  );
}
