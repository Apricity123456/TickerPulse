"use client";

import { useLanguage } from "@/context/LanguageContext";
import { formatCurrency } from "@/lib/formatters";
import type { FinancialPeriod } from "@/types/stock";

type FinancialTableProps = {
  currency: string;
  data: FinancialPeriod[];
};

export default function FinancialTable({ currency, data }: FinancialTableProps) {
  const { t } = useLanguage();

  return (
    <div className="rounded-lg border border-slate-200 p-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-ink">{t("financial.title")}</h2>
          <p className="mt-1 text-sm text-muted">{t("financial.subtitle")}</p>
        </div>
        <span className="text-xs font-medium uppercase tracking-wide text-muted">
                  {t("common.currency")}: {currency}
        </span>
      </div>

      <div className="mt-5 overflow-x-auto rounded-md border border-slate-200">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead className="bg-panel text-left text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">{t("financial.period")}</th>
              <th className="px-4 py-3 text-right font-medium">{t("financial.revenue")}</th>
              <th className="px-4 py-3 text-right font-medium">{t("financial.grossProfit")}</th>
              <th className="px-4 py-3 text-right font-medium">
                {t("financial.operatingExpense")}
              </th>
              <th className="px-4 py-3 text-right font-medium">
                {t("financial.operatingIncome")}
              </th>
              <th className="px-4 py-3 text-right font-medium">{t("financial.netIncome")}</th>
              <th className="px-4 py-3 text-right font-medium">{t("financial.eps")}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((period) => (
              <tr key={period.period} className="border-t border-slate-200">
                <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">
                  {period.period}
                </td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(period.revenue, currency)}
                </td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(period.grossProfit, currency)}
                </td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(period.operatingExpense, currency)}
                </td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(period.operatingIncome, currency)}
                </td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(period.netIncome, currency)}
                </td>
                <td className="px-4 py-3 text-right">
                  {period.eps.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
