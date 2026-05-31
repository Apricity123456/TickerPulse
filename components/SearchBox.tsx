"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function SearchBox() {
  const [ticker, setTicker] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const { t } = useLanguage();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedTicker = ticker.trim().toUpperCase();

    if (!/^[A-Z.-]{1,10}$/.test(normalizedTicker)) {
      setError(t("search.invalidTicker"));
      return;
    }

    setError("");
    router.push(`/stock/${encodeURIComponent(normalizedTicker)}`);
  }

  return (
    <form className="w-full" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          aria-label="Ticker"
          className="h-12 min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-4 text-base font-medium uppercase text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
          onChange={(event) => setTicker(event.target.value)}
          placeholder="AAPL, TSLA, MSFT"
          value={ticker}
        />
        <button
          className="h-12 rounded-md bg-accent px-6 text-sm font-semibold text-white transition hover:bg-teal-800"
          type="submit"
        >
          {t("common.search")}
        </button>
      </div>
      {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
    </form>
  );
}
