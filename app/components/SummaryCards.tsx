"use client";
import React from "react";
import { EnrichedStock } from "@/app/types/portfolio";

interface Props {
  portfolioData: EnrichedStock[];
  lastUpdated: Date | null;
}

function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

// cards for the top of the page with the main stats
export default function SummaryCards({ portfolioData, lastUpdated }: Props) {
  const totalInvestment = portfolioData.reduce((s, st) => s + st.investment, 0);
  const totalPresentValue = portfolioData.reduce(
    (s, st) => s + (st.presentValue ?? st.investment),
    0,
  );
  const totalGainLoss = totalPresentValue - totalInvestment;
  const totalGainLossPercent = (totalGainLoss / totalInvestment) * 100;
  const isGain = totalGainLoss >= 0;

  const cards = [
    {
      label: "Total Investment",
      value: formatINR(totalInvestment),
      sub: `${portfolioData.length} stocks`,
      color: "from-blue-600/30 to-blue-800/10 border-blue-500/30",
      icon: "💼",
    },
    {
      label: "Present Value",
      value: formatINR(totalPresentValue),
      sub: "Live market value",
      color: "from-cyan-600/30 to-cyan-800/10 border-cyan-500/30",
      icon: "📈",
    },
    {
      label: "Total Gain / Loss",
      value: `${isGain ? "+" : ""}${formatINR(totalGainLoss)}`,
      sub: `${isGain ? "▲" : "▼"} ${Math.abs(totalGainLossPercent).toFixed(2)}%`,
      color: isGain
        ? "from-emerald-600/30 to-emerald-800/10 border-emerald-500/30"
        : "from-red-600/30 to-red-800/10 border-red-500/30",
      icon: isGain ? "🚀" : "📉",
      valueColor: isGain ? "text-emerald-400" : "text-red-400",
    },
    {
      label: "Last Updated",
      value: lastUpdated
        ? lastUpdated.toLocaleTimeString("en-IN")
        : "Loading...",
      sub: "Auto-refresh: 15s",
      color: "from-violet-600/30 to-violet-800/10 border-violet-500/30",
      icon: "🔄",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-xl border bg-gradient-to-br ${card.color} p-5`}
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-slate-400 text-xs uppercase tracking-widest font-medium">
              {card.label}
            </p>
            <span className="text-xl">{card.icon}</span>
          </div>
          <p
            className={`text-xl font-bold font-mono ${card.valueColor ?? "text-white"}`}
          >
            {card.value}
          </p>
          <p
            className={`text-xs mt-1 ${card.valueColor ? card.valueColor : "text-slate-400"}`}
          >
            {card.sub}
          </p>
        </div>
      ))}
    </div>
  );
}
