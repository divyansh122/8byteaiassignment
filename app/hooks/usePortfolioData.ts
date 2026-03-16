"use client";
import { useState, useEffect, useCallback } from "react";
import { stocks } from "@/app/data/stocks";
import { EnrichedStock } from "@/app/types/portfolio";

export function usePortfolioData() {
  // all the stock data with extra stuff added
  const [portfolioData, setPortfolioData] = useState<EnrichedStock[]>([]);
  // show loading spinner?
  const [loading, setLoading] = useState(true);
  // for showing errors if api breaks
  const [error, setError] = useState<string | null>(null);
  // when was this last updated
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // logic for fetching everything
  const fetchAllStocks = useCallback(async () => {
    try {
      // need total to find % later
      const totalInvestment = stocks.reduce(
        (sum, stock) => sum + stock.purchasePrice * stock.qty, 0
      );

      // fetch all stocks at once so it's faster
      const results = await Promise.all(
        stocks.map(async (stock) => {
          try {
            const res = await fetch(
              `/api/stocks?symbol=${stock.yahooSymbol}`
            );
            const data = await res.json();
            // math for the table fields
            const investment = stock.purchasePrice * stock.qty;
            const presentValue = data.cmp ? data.cmp * stock.qty : null;
            const gainLoss = presentValue ? presentValue - investment : null;
            const gainLossPercent = gainLoss ? (gainLoss / investment) * 100 : null;
            const portfolioPercent = (investment / totalInvestment) * 100;

            // return the object with everything in it
            const enriched: EnrichedStock = {
              ...stock,
              investment,
              portfolioPercent,
              cmp: data.cmp,
              presentValue,
              gainLoss,
              gainLossPercent,
              pe: data.pe,
              latestEarnings: data.eps,
            };

            return enriched;

          } catch {
            // fail safe if one stock api call fails
            const investment = stock.purchasePrice * stock.qty;
            return {
              ...stock,
              investment,
              portfolioPercent: (investment / totalInvestment) * 100,
              cmp: null,
              presentValue: null,
              gainLoss: null,
              gainLossPercent: null,
              pe: null,
              latestEarnings: null,
            } as EnrichedStock;
          }
        })
      );

      setPortfolioData(results);
      setLastUpdated(new Date());
      setError(null);

    } catch (err) {
      setError("Failed to fetch portfolio data. Retrying...");
      console.error(err);
    } finally {
      // done loading
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // get data when page opens
    fetchAllStocks();

    // refresh every 15s to stay updated
    const interval = setInterval(fetchAllStocks, 15000);

    // stop refresh if user leaves page
    return () => clearInterval(interval);
  }, [fetchAllStocks]);

  return { portfolioData, loading, error, lastUpdated, refetch: fetchAllStocks };
}