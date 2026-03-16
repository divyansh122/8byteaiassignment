"use client";
import { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import { EnrichedStock } from "@/app/types/portfolio";

interface Props {
  stocks: EnrichedStock[];
}

// helper for indian rupee format
function formatINR(value: number | null): string {
  if (value === null || value === undefined) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatNum(value: number | null, decimals = 2): string {
  if (value === null || value === undefined) return "—";
  return value.toFixed(decimals);
}

export default function PortfolioTable({ stocks }: Props) {
  // table columns config
  const columns = useMemo<ColumnDef<EnrichedStock>[]>(
    () => [
      {
        header: "Stock",
        accessorKey: "name",
        cell: ({ row }) => (
          <div>
            <div className="font-semibold text-white text-sm">
              {row.original.name}
            </div>
            <div className="text-xs text-slate-400 font-mono">
              {row.original.symbol}
            </div>
          </div>
        ),
      },
      {
        header: "Buy Price",
        accessorKey: "purchasePrice",
        cell: ({ getValue }) => (
          <span className="text-slate-300 font-mono text-sm">
            ₹{(getValue() as number).toLocaleString("en-IN")}
          </span>
        ),
      },
      {
        header: "Qty",
        accessorKey: "qty",
        cell: ({ getValue }) => (
          <span className="text-slate-300 font-mono text-sm">
            {(getValue() as number).toLocaleString("en-IN")}
          </span>
        ),
      },
      {
        header: "Investment",
        accessorKey: "investment",
        cell: ({ getValue }) => (
          <span className="text-slate-300 font-mono text-sm">
            {formatINR(getValue() as number)}
          </span>
        ),
      },
      {
        header: "Portfolio %",
        accessorKey: "portfolioPercent",
        cell: ({ getValue }) => {
          const val = getValue() as number;
          return (
            <div className="flex items-center gap-2">
              <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-400 rounded-full"
                  style={{ width: `${Math.min(val, 100)}%` }}
                />
              </div>
              <span className="text-slate-300 font-mono text-xs">
                {formatNum(val)}%
              </span>
            </div>
          );
        },
      },
      {
        header: "NSE/BSE",
        accessorKey: "symbol",
        cell: ({ getValue }) => (
          <span className="px-2 py-0.5 bg-slate-700 rounded text-xs font-mono text-cyan-300">
            {getValue() as string}
          </span>
        ),
      },
      {
        header: "CMP",
        accessorKey: "cmp",
        cell: ({ getValue }) => {
          const val = getValue() as number | null;
          return val === null ? (
            <span className="text-slate-500 text-xs animate-pulse">
              Loading...
            </span>
          ) : (
            <span className="text-white font-mono font-semibold text-sm">
              ₹{val.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
            </span>
          );
        },
      },
      {
        header: "Present Value",
        accessorKey: "presentValue",
        cell: ({ getValue }) => (
          <span className="text-slate-300 font-mono text-sm">
            {formatINR(getValue() as number | null)}
          </span>
        ),
      },
      {
        header: "Gain / Loss",
        accessorKey: "gainLoss",
        cell: ({ row }) => {
          const gl = row.original.gainLoss;
          const glp = row.original.gainLossPercent;
          if (gl === null) return <span className="text-slate-500">—</span>;
          const isGain = gl >= 0;
          return (
            <div className={isGain ? "text-emerald-400" : "text-red-400"}>
              <div className="font-mono font-semibold text-sm">
                {isGain ? "+" : ""}
                {formatINR(gl)}
              </div>
              <div className="text-xs">
                {isGain ? "▲" : "▼"} {Math.abs(glp ?? 0).toFixed(2)}%
              </div>
            </div>
          );
        },
      },
      {
        header: "P/E",
        accessorKey: "pe",
        cell: ({ getValue }) => {
          const val = getValue() as number | null;
          return val === null ? (
            <span className="text-slate-500 text-xs">—</span>
          ) : (
            <span className="text-amber-300 font-mono text-sm">
              {formatNum(val)}
            </span>
          );
        },
      },
      {
        header: "EPS",
        accessorKey: "latestEarnings",
        cell: ({ getValue }) => {
          const val = getValue() as number | null;
          return val === null ? (
            <span className="text-slate-500 text-xs">—</span>
          ) : (
            <span className="text-violet-300 font-mono text-sm">
              ₹{formatNum(val)}
            </span>
          );
        },
      },
    ],
    [],
  );

  const table = useReactTable({
    data: stocks,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="border-b border-slate-700">
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row, i) => (
            <tr
              key={row.id}
              className={`
                border-b border-slate-800 transition-colors duration-150
                hover:bg-slate-800/60
                ${i % 2 === 0 ? "bg-slate-900/40" : "bg-slate-900/20"}
              `}
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3 whitespace-nowrap">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
