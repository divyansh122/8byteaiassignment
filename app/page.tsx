"use client";
import React, { useMemo } from "react";
import { usePortfolioData } from "@/app/hooks/usePortfolioData";
import SectorGroup from "@/app/components/SectorGroup";
import SummaryCards from "@/app/components/SummaryCards";
import { EnrichedStock } from "@/app/types/portfolio";

export default function Home() {
  const { portfolioData, loading, error, lastUpdated, refetch } =
    usePortfolioData();

  // sort by sector logic
  const groupedBySector = useMemo(() => {
    const groups: Record<string, EnrichedStock[]> = {};
    portfolioData.forEach((stock) => {
      if (!groups[stock.sector]) groups[stock.sector] = [];
      groups[stock.sector].push(stock);
    });
    return groups;
  }, [portfolioData]);

  // which sector comes first
  const sectorOrder = [
    "Financial",
    "Technology",
    "Consumer",
    "Power",
    "Pipes",
    "Others",
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="fixed inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="relative max-w-[1600px] mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white">
              Portfolio <span className="text-cyan-400">Dashboard</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Live market data · Auto-refresh every 15s
            </p>
          </div>

          <button
            onClick={refetch}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-sm text-slate-300 transition-colors disabled:opacity-50"
          >
            <span className={loading ? "animate-spin" : ""}>↻</span>
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 px-4 py-3 rounded-lg bg-red-900/30 border border-red-500/40 text-red-300 text-sm">
            ⚠️ {error}
          </div>
        )}

        {/* skeleton loader while waiting */}
        {loading && portfolioData.length === 0 && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-32 rounded-xl bg-slate-800/50 animate-pulse border border-slate-700"
              />
            ))}
          </div>
        )}

        {/* actual dashboard content */}
        {portfolioData.length > 0 && (
          <>
            <SummaryCards
              portfolioData={portfolioData}
              lastUpdated={lastUpdated}
            />

            {sectorOrder.map((sector) =>
              groupedBySector[sector] ? (
                <SectorGroup
                  key={sector}
                  sector={sector}
                  stocks={groupedBySector[sector]}
                />
              ) : null,
            )}

            {/* catch all for sectors not in the order list */}
            {Object.keys(groupedBySector)
              .filter((s) => !sectorOrder.includes(s))
              .map((sector) => (
                <SectorGroup
                  key={sector}
                  sector={sector}
                  stocks={groupedBySector[sector]}
                />
              ))}
          </>
        )}

        {/* copyright and info */}
        <p className="text-center text-slate-600 text-xs mt-10">
          Data sourced from Yahoo Finance via unofficial API · For informational
          purposes only
        </p>
      </div>
    </main>
  );
}
