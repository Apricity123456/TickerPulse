"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useLanguage } from "@/context/LanguageContext";
import type { FinancialPeriod } from "@/types/stock";

type RevenueChartProps = {
  data: FinancialPeriod[];
};

function toBillions(value: number) {
  return `${(value / 1_000_000_000).toFixed(0)}B`;
}

export default function RevenueChart({ data }: RevenueChartProps) {
  const { t } = useLanguage();

  return (
    <div className="h-[340px] w-full">
      <ResponsiveContainer height="100%" width="100%">
        <BarChart data={data} margin={{ left: 8, right: 8, top: 8 }}>
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
          <XAxis dataKey="period" fontSize={12} tickLine={false} />
          <YAxis fontSize={12} tickFormatter={toBillions} tickLine={false} width={48} />
          <Tooltip
            formatter={(value, _name, item) => [
              toBillions(Number(value)),
              item.dataKey === "revenue" ? t("chart.revenue") : t("chart.netIncome"),
            ]}
            labelStyle={{ color: "#15171a" }}
          />
          <Legend />
          <Bar dataKey="revenue" fill="#0f766e" name={t("chart.revenue")} radius={[4, 4, 0, 0]} />
          <Bar
            dataKey="netIncome"
            fill="#475569"
            name={t("chart.netIncome")}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
