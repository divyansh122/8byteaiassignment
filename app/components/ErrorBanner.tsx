"use client";

interface Props {
  message: string;
}

// simple banner for when things go south
export default function ErrorBanner({ message }: Props) {
  return (
    <div className="mb-6 px-4 py-3 rounded-lg bg-red-900/30 border border-red-500/40 text-red-300 text-sm flex items-center gap-2">
      <span>⚠️</span>
      <span>{message}</span>
    </div>
  );
}
