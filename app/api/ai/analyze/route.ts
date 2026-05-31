import { NextResponse } from "next/server";
import type { FinancialMetric, FinancialPeriod } from "@/types/stock";

type AnalyzePayload = {
  ticker: string;
  companyName: string;
  metrics: FinancialMetric[];
  financials: FinancialPeriod[];
};

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
};

type ClaudeResponse = {
  content?: Array<{
    type?: string;
    text?: string;
  }>;
};

function getMetric(metrics: FinancialMetric[], label: string) {
  return metrics.find((metric) => metric.label.toLowerCase() === label.toLowerCase())?.value;
}

function parseMetricNumber(value: string | undefined) {
  if (!value || value === "—") {
    return undefined;
  }

  const normalized = value.replace(/[$,%]/g, "");
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function getRevenueGrowth(financials: FinancialPeriod[]) {
  const first = financials[0]?.revenue;
  const last = financials[financials.length - 1]?.revenue;

  if (!first || !last) {
    return undefined;
  }

  return ((last - first) / Math.abs(first)) * 100;
}

function buildPrompt(payload: AnalyzePayload) {
  const revenueGrowth = getRevenueGrowth(payload.financials);
  const metrics = payload.metrics.map((metric) => `${metric.label}: ${metric.value}`).join("; ");
  const financials = payload.financials
    .map(
      (period) =>
        `${period.period}: revenue ${period.revenue}, net income ${period.netIncome}`,
    )
    .join("; ");

  return [
    "You are a sharp equity research assistant.",
    "Give exactly one concise sentence in plain English.",
    "Do not provide investment advice, price targets, or buy/sell recommendations.",
    "Be specific and direct about valuation, profitability, or growth quality.",
    `Company: ${payload.companyName} (${payload.ticker}).`,
    `Metrics: ${metrics}.`,
    `Revenue growth over provided periods: ${
      revenueGrowth === undefined ? "unknown" : `${revenueGrowth.toFixed(1)}%`
    }.`,
    `Quarterly financials: ${financials}.`,
  ].join("\n");
}

function localCritique(payload: AnalyzePayload) {
  const pe = parseMetricNumber(getMetric(payload.metrics, "Trailing P/E"));
  const roe = parseMetricNumber(getMetric(payload.metrics, "ROE"));
  const revenueGrowth = getRevenueGrowth(payload.financials);
  const netIncomeLatest = payload.financials[payload.financials.length - 1]?.netIncome;

  if (revenueGrowth !== undefined && revenueGrowth < -5) {
    return `${payload.ticker} looks profitable, but the recent revenue trend is heading the wrong way, so the quality of growth deserves scrutiny.`;
  }

  if (pe !== undefined && pe > 40 && revenueGrowth !== undefined && revenueGrowth < 10) {
    return `${payload.ticker} is priced like a high-growth compounder, but the recent revenue trend does not fully justify that premium.`;
  }

  if (roe !== undefined && roe > 30 && netIncomeLatest && netIncomeLatest > 0) {
    return `${payload.ticker} shows strong profitability, but the next question is whether that return profile can hold without margin pressure.`;
  }

  if (netIncomeLatest !== undefined && netIncomeLatest < 0) {
    return `${payload.ticker} still needs to prove earnings durability, because recent net income is negative despite the market narrative.`;
  }

  return `${payload.ticker} looks financially steady on the available metrics, but there is not enough signal here to call it exceptional.`;
}

function validatePayload(payload: Partial<AnalyzePayload>) {
  return Boolean(
    payload.ticker &&
      payload.companyName &&
      Array.isArray(payload.metrics) &&
      Array.isArray(payload.financials),
  );
}

async function callGemini(prompt: string, apiKey: string) {
  const model = process.env.AI_MODEL || "gemini-2.5-flash";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 80,
        },
      }),
      signal: AbortSignal.timeout(12_000),
    },
  );

  if (!response.ok) {
    throw new Error(`Gemini returned ${response.status}`);
  }

  const data = (await response.json()) as GeminiResponse;
  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
}

async function callClaude(prompt: string, apiKey: string) {
  const model = process.env.AI_MODEL || "claude-3-5-sonnet-latest";
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 80,
      temperature: 0.35,
      messages: [{ role: "user", content: prompt }],
    }),
    signal: AbortSignal.timeout(12_000),
  });

  if (!response.ok) {
    throw new Error(`Claude returned ${response.status}`);
  }

  const data = (await response.json()) as ClaudeResponse;
  return data.content?.find((item) => item.type === "text")?.text?.trim();
}

export async function POST(request: Request) {
  const payload = (await request.json()) as Partial<AnalyzePayload>;

  if (!validatePayload(payload)) {
    return NextResponse.json(
      { error: "Invalid analysis payload." },
      { status: 400 },
    );
  }

  const input = payload as AnalyzePayload;
  const apiKey = process.env.AI_API_KEY;
  const provider = (process.env.AI_PROVIDER || "gemini").toLowerCase();

  if (!apiKey) {
    return NextResponse.json({
      critique: localCritique(input),
      source: "local",
      message: "Set AI_API_KEY in .env.local to enable hosted AI analysis.",
    });
  }

  try {
    const prompt = buildPrompt(input);
    const critique =
      provider === "claude"
        ? await callClaude(prompt, apiKey)
        : await callGemini(prompt, apiKey);

    return NextResponse.json({
      critique: critique || localCritique(input),
      source: critique ? provider : "local",
    });
  } catch {
    return NextResponse.json({
      critique: localCritique(input),
      source: "local",
      message: "Hosted AI analysis failed, so TickerPulse used local rules.",
    });
  }
}
