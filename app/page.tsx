"use client";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import SearchBox from "@/components/SearchBox";
import Watchlist from "@/components/Watchlist";
import { useLanguage } from "@/context/LanguageContext";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-white">
      <section className="border-b border-slate-200 bg-panel">
        <div className="mx-auto flex min-h-[360px] max-w-6xl flex-col justify-center px-6 py-12">
          <div className="mb-8 flex justify-end">
            <LanguageSwitcher />
          </div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            {t("home.eyebrow")}
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-ink md:text-6xl">
            TickerPulse
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg">
            {t("home.description")}
          </p>
          <div className="mt-8 max-w-2xl">
            <SearchBox />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <Watchlist />
      </section>
    </main>
  );
}
