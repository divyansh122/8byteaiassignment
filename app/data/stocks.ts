import { Stock } from "@/app/types/portfolio";

export const stocks: Stock[] = [
  // money stuff
  { id: 1,  name: "HDFC Bank",          purchasePrice: 1490, qty: 50,   sector: "Financial", symbol: "HDFCBANK", yahooSymbol: "HDFCBANK.NS" },
  { id: 2,  name: "Bajaj Finance",      purchasePrice: 6466, qty: 15,   sector: "Financial", symbol: "BAJFINANCE", yahooSymbol: "BAJFINANCE.NS" },
  { id: 3,  name: "ICICI Bank",         purchasePrice: 780,  qty: 84,   sector: "Financial", symbol: "532174",    yahooSymbol: "ICICIBANK.NS" },
  { id: 4,  name: "Bajaj Housing",      purchasePrice: 130,  qty: 504,  sector: "Financial", symbol: "544252",    yahooSymbol: "BAJAJHFL.NS" },
  { id: 5,  name: "Savani Financials",  purchasePrice: 24,   qty: 1080, sector: "Financial", symbol: "511577",    yahooSymbol: "SAVANI.BO" },

  // it/software
  { id: 6,  name: "Affle India",        purchasePrice: 1151, qty: 50,   sector: "Technology", symbol: "AFFLE",   yahooSymbol: "AFFLE.NS" },
  { id: 7,  name: "LTI Mindtree",       purchasePrice: 4775, qty: 16,   sector: "Technology", symbol: "LTIM",    yahooSymbol: "LTIM.NS" },
  { id: 8,  name: "KPIT Tech",          purchasePrice: 672,  qty: 61,   sector: "Technology", symbol: "542651",  yahooSymbol: "KPITTECH.NS" },
  { id: 9,  name: "Tata Tech",          purchasePrice: 1072, qty: 63,   sector: "Technology", symbol: "544028",  yahooSymbol: "TATATECH.NS" },
  { id: 10, name: "BLS E-Services",     purchasePrice: 232,  qty: 191,  sector: "Technology", symbol: "544107",  yahooSymbol: "BLSE.NS" },
  { id: 11, name: "Tanla",              purchasePrice: 1134, qty: 45,   sector: "Technology", symbol: "532790",  yahooSymbol: "TANLA.NS" },

  // shopping
  { id: 12, name: "Dmart",              purchasePrice: 3777, qty: 27,   sector: "Consumer", symbol: "DMART",     yahooSymbol: "DMART.NS" },
  { id: 13, name: "Tata Consumer",      purchasePrice: 845,  qty: 90,   sector: "Consumer", symbol: "532540",    yahooSymbol: "TATACONSUM.NS" },
  { id: 14, name: "Pidilite",           purchasePrice: 2376, qty: 36,   sector: "Consumer", symbol: "500331",    yahooSymbol: "PIDILITIND.NS" },

  // electricity etc
  { id: 15, name: "Tata Power",         purchasePrice: 224,  qty: 225,  sector: "Power", symbol: "500400",       yahooSymbol: "TATAPOWER.NS" },
  { id: 16, name: "KPI Green",          purchasePrice: 875,  qty: 50,   sector: "Power", symbol: "542323",       yahooSymbol: "KPIGREEN.NS" },
  { id: 17, name: "Suzlon",             purchasePrice: 44,   qty: 450,  sector: "Power", symbol: "532667",       yahooSymbol: "SUZLON.NS" },
  { id: 18, name: "Gensol",             purchasePrice: 998,  qty: 45,   sector: "Power", symbol: "542851",       yahooSymbol: "GENSOL.NS" },

  // piping
  { id: 19, name: "Hariom Pipes",       purchasePrice: 580,  qty: 60,   sector: "Pipes", symbol: "543517",       yahooSymbol: "HARIOMPIPE.NS" },
  { id: 20, name: "Astral",             purchasePrice: 1517, qty: 56,   sector: "Pipes", symbol: "ASTRAL",       yahooSymbol: "ASTRAL.NS" },
  { id: 21, name: "Polycab",            purchasePrice: 2818, qty: 28,   sector: "Pipes", symbol: "542652",       yahooSymbol: "POLYCAB.NS" },

  // random ones
  { id: 22, name: "Clean Science",      purchasePrice: 1610, qty: 32,   sector: "Others", symbol: "543318",      yahooSymbol: "CLEAN.NS" },
  { id: 23, name: "Deepak Nitrite",     purchasePrice: 2248, qty: 27,   sector: "Others", symbol: "506401",      yahooSymbol: "DEEPAKNTR.NS" },
  { id: 24, name: "Fine Organic",       purchasePrice: 4284, qty: 16,   sector: "Others", symbol: "541557",      yahooSymbol: "FINEORG.NS" },
  { id: 25, name: "Gravita",            purchasePrice: 2037, qty: 8,    sector: "Others", symbol: "533282",      yahooSymbol: "GRAVITA.NS" },
  { id: 26, name: "SBI Life",           purchasePrice: 1197, qty: 49,   sector: "Others", symbol: "540719",      yahooSymbol: "SBILIFE.NS" },
];