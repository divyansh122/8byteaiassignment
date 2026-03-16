export interface Stock {
  id: number;
  name: string;           
  purchasePrice: number;  
  qty: number;            
  sector: string;         
  symbol: string;         
  yahooSymbol: string;  
}

export interface EnrichedStock extends Stock {
  investment: number;       // purchasePrice × qty
  portfolioPercent: number;     // % of total portfolio
  cmp: number | null;      
  presentValue: number | null;  // cmp × qty
  gainLoss: number | null;      // presentValue - investment
  gainLossPercent: number | null;
  pe: number | null;            
  latestEarnings: number | null; 
}

export interface SectorSummary {
  sector: string;
  totalInvestment: number;
  totalPresentValue: number;
  totalGainLoss: number;
}