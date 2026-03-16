# 📊 Portfolio Dashboard

A sleek, real-time stock portfolio tracker built with **Next.js 15**, **TanStack Table**, and **Yahoo Finance**. This dashboard organizes your holdings by sector and provides live updates on Current Market Price (CMP), Gains/Losses, and Portfolio distribution.

![Portfolio Dashboard Mockup](https://images.unsplash.com/photo-1611974717482-480928d195d7?auto=format&fit=crop&q=80&w=1200)

## ✨ Features

- **Live Market Data**: Automatically refreshes stock prices every 15 seconds using the Yahoo Finance API.
- **Sector Grouping**: Automatically groups your portfolio into sectors (Financial, Tech, Power, etc.) with collapsible sections.
- **Real-time Math**: Calculates Investment Value, Present Value, Total Gain/Loss, and Portfolio Percentage on the fly.
- **Responsive Design**: Premium dark-mode UI with a grid background effect, built using Tailwind CSS.
- **Performance**: Parallel fetching ensures that all 26+ stocks update nearly instantly.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Data Source**: [yahoo-finance2](https://github.com/gadicc/node-yahoo-finance2)
- **Table System**: [TanStack Table v8](https://tanstack.com/table/v8)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: React Hooks (useMemo, useCallback, useState)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/8bytetask.git
   cd 8bytetask
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open the app**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

- `app/api/stocks/route.ts`: Backend API route that proxies requests to Yahoo Finance to avoid CORS issues.
- `app/hooks/usePortfolioData.ts`: Custom hook containing the logic for parallel fetching and data calculations.
- `app/components/`: Modular UI components for tables, sector groups, and summary cards.
- `app/data/stocks.ts`: The "Source of Truth" file where you can add/edit your stock holdings.

## 📝 Usage

To track your own stocks, simply edit the `app/data/stocks.ts` file:

```typescript
{
  id: 1,
  name: "Your Stock Name",
  purchasePrice: 100,
  qty: 10,
  sector: "Financial",
  symbol: "XYZ",
  yahooSymbol: "XYZ.NS" // Use .NS for NSE or .BO for BSE
}
```

## 🛡️ License

This project is open-source and available under the MIT License.

---

_Disclaimer: This dashboard uses an unofficial Yahoo Finance API wrapper. For informational purposes only._
