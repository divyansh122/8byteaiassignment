"use client";
import { useState } from "react";
import { EnrichedStock } from "@/app/types/portfolio";
import PortfolioTable from "./PortfolioTable";

interface Props {
  sector: string;
  stocks: EnrichedStock[];
}

// icons for each sector
const sectorIcons: Record<string, string> = {
  Financial: "🏦",
  Technology: "💻",
  Consumer: "🛒",
  Power: "⚡",
  Pipes: "🔧",
  Others: "📦",
};

const sectorColors: Record<string, string> = {
  Financial: "from-blue-500/20 to-cyan-500/10 border-blue-500/30",
  Technology: "from-violet-500/20 to-purple-500/10 border-violet-500/30",
  Consumer: "from-emerald-500/20 to-teal-500/10 border-emerald-500/30",
  Power: "from-amber-500/20 to-yellow-500/10 border-amber-500/30",
  Pipes: "from-orange-500/20 to-red-500/10 border-orange-500/30",
  Others: "from-slate-500/20 to-gray-500/10 border-slate-500/30",
};

function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function SectorGroup({ sector, stocks }: Props) {
  const [isOpen, setIsOpen] = useState(true);

  // math for the sector header
  const totalInvestment = stocks.reduce((s, st) => s + st.investment, 0);
  const totalPresentValue = stocks.reduce(
    (s, st) => s + (st.presentValue ?? st.investment),
    0,
  );
  const totalGainLoss = totalPresentValue - totalInvestment;
  const totalGainLossPercent = (totalGainLoss / totalInvestment) * 100;
  const isGain = totalGainLoss >= 0;

  const colorClass = sectorColors[sector] ?? sectorColors["Others"];
  const icon = sectorIcons[sector] ?? "📊";

  return (
    <div
      className={`rounded-xl border bg-gradient-to-br ${colorClass} mb-4 overflow-hidden`}
    >
      {/* clickable header to open/close */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-colors"
      >
        {/* icons and stuff */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div className="text-left">
            <h2 className="text-white font-bold text-lg tracking-tight">
              {sector}
            </h2>
            <p className="text-slate-400 text-xs">{stocks.length} stocks</p>
          </div>
        </div>

        {/* summary stats for the group */}
        <div className="flex items-center gap-8">
          <div className="text-right hidden sm:block">
            <p className="text-slate-400 text-xs uppercase tracking-wider">
              Investment
            </p>
            <p className="text-white font-mono font-semibold">
              {formatINR(totalInvestment)}
            </p>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-slate-400 text-xs uppercase tracking-wider">
              Present Value
            </p>
            <p className="text-white font-mono font-semibold">
              {formatINR(totalPresentValue)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-xs uppercase tracking-wider">
              Gain / Loss
            </p>
            <p
              className={`font-mono font-bold ${isGain ? "text-emerald-400" : "text-red-400"}`}
            >
              {isGain ? "+" : ""}
              {formatINR(totalGainLoss)}
            </p>
            <p
              className={`text-xs font-mono ${isGain ? "text-emerald-500" : "text-red-500"}`}
            >
              {isGain ? "▲" : "▼"} {Math.abs(totalGainLossPercent).toFixed(2)}%
            </p>
          </div>
          {/* arrow to show state */}
          <span
            className={`text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          >
            ▼
          </span>
        </div>
      </button>

      {/* the actual table of stocks */}
      {isOpen && (
        <div className="border-t border-white/10">
          <PortfolioTable stocks={stocks} />
        </div>
      )}
    </div>
  );
}
