"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { FinancialMetric, FinancialPeriod } from "@/types/stock";

type AICritiqueProps = {
  ticker: string;
  companyName: string;
  metrics: FinancialMetric[];
  financials: FinancialPeriod[];
};

type AnalyzeResponse = {
  critique?: string;
  source?: string;
  message?: string;
  error?: string;
};

export default function AICritique({
  ticker,
  companyName,
  metrics,
  financials,
}: AICritiqueProps) {
  const [critique, setCritique] = useState("");
  const [source, setSource] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { t } = useLanguage();

  async function generateCritique() {
    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/ai/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ticker,
          companyName,
          metrics,
          financials,
        }),
      });

      const data = (await response.json()) as AnalyzeResponse;

      if (!response.ok) {
        throw new Error(data.error || t("ai.error"));
      }

      setCritique(data.critique || "");
      setSource(data.source || "");
      setMessage(data.message || "");
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : t("ai.error"));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-ink p-5 text-white">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-200">
            {t("ai.eyebrow")}
          </p>
          <h2 className="mt-2 text-xl font-semibold">{t("ai.title")}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">{t("ai.description")}</p>
        </div>

        <button
          className="h-10 rounded-md bg-white px-4 text-sm font-semibold text-ink transition hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isLoading}
          onClick={generateCritique}
          type="button"
        >
          {isLoading ? t("ai.generating") : t("ai.button")}
        </button>
      </div>

      <div className="mt-5 min-h-[80px] rounded-md border border-white/10 bg-white/5 p-4">
        {isLoading ? (
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-teal-200" />
            {t("ai.loading")}
          </div>
        ) : null}

        {!isLoading && critique ? (
          <div>
            <p className="text-lg font-medium leading-8">{critique}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
              {source ? <span>{t("ai.source")}: {source}</span> : null}
              {message ? <span>{message}</span> : null}
            </div>
          </div>
        ) : null}

        {!isLoading && !critique && !error ? (
          <p className="text-sm leading-6 text-slate-300">
            {t("ai.empty")}
          </p>
        ) : null}

        {!isLoading && error ? <p className="text-sm text-red-200">{error}</p> : null}
      </div>
    </section>
  );
}
