import { NextRequest, NextResponse } from "next/server";
import YahooFinance from "yahoo-finance2";

const yahooFinance = new YahooFinance();

// this should fetch data from yahoo, hope it doesnt break
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const symbol = searchParams.get("symbol");

  if (!symbol) {
    return NextResponse.json(
      { error: "Symbol is required" },
      { status: 400 }
    );
  }

  try {
    const quote = await yahooFinance.quote(symbol);

    if (!quote) {
      return NextResponse.json(
        { symbol, cmp: null, pe: null, eps: null, error: "Quote not found" },
        { status: 200 }
      );
    }

    return NextResponse.json({
      symbol,
      cmp: quote.regularMarketPrice ?? null,
      pe: quote.trailingPE ?? null,
      eps: quote.epsTrailingTwelveMonths ?? null,
    });

  } catch (error) {
    console.error(`Failed to fetch ${symbol}:`, error);
    return NextResponse.json(
      { symbol, cmp: null, pe: null, eps: null, error: "Fetch failed" },
      { status: 200 }
    );
  }
}