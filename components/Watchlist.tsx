"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const STORAGE_KEY = "tickerpulse.watchlist";

export default function Watchlist() {
  const [items, setItems] = useState<string[]>([]);
  const [ticker, setTicker] = useState("");
  const [error, setError] = useState("");
  const { t } = useLanguage();

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setItems(JSON.parse(stored) as string[]);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function addTicker(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedTicker = ticker.trim().toUpperCase();

    if (!/^[A-Z.-]{1,10}$/.test(normalizedTicker)) {
      setError(t("watchlist.invalid"));
      return;
    }

    setItems((current) =>
      current.includes(normalizedTicker) ? current : [normalizedTicker, ...current],
    );
    setTicker("");
    setError("");
  }

  function removeTicker(tickerToRemove: string) {
    setItems((current) => current.filter((item) => item !== tickerToRemove));
  }

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-ink">{t("watchlist.title")}</h2>
          <p className="mt-1 text-sm text-muted">{t("watchlist.subtitle")}</p>
        </div>

        <form className="flex w-full max-w-md gap-2" onSubmit={addTicker}>
          <input
            aria-label={t("watchlist.placeholder")}
            className="h-10 min-w-0 flex-1 rounded-md border border-slate-300 px-3 text-sm uppercase outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            onChange={(event) => setTicker(event.target.value)}
            placeholder={t("watchlist.placeholder")}
            value={ticker}
          />
          <button
            className="h-10 rounded-md border border-slate-300 px-4 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
            type="submit"
          >
            {t("common.add")}
          </button>
        </form>
      </div>

      {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-300 p-5 text-sm text-muted">
            {t("watchlist.empty")}
          </div>
        ) : (
          items.map((item) => (
            <div
              className="flex items-center justify-between rounded-lg border border-slate-200 p-4"
              key={item}
            >
              <Link className="font-semibold text-ink hover:text-accent" href={`/stock/${item}`}>
                {item}
              </Link>
              <button
                aria-label={`${t("common.remove")} ${item}`}
                className="rounded-md px-2 py-1 text-sm text-muted hover:bg-slate-100 hover:text-ink"
                onClick={() => removeTicker(item)}
                type="button"
              >
                {t("common.remove")}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
