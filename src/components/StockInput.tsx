'use client';

import { useState } from 'react';

interface StockInputProps {
  onAddStock: (ticker: string) => Promise<void>;
}

export default function StockInput({ onAddStock }: StockInputProps) {
  const [ticker, setTicker] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker.trim()) return;
    
    await onAddStock(ticker);

    setTicker('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={ticker}
        onChange={(e) => setTicker(e.target.value.toUpperCase())}
        placeholder="e.g., AAPL"
        className="flex-grow bg-gray-700 text-white border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
      />
      <button
        type="submit"
        className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300"
      >
        Add
      </button>
    </form>
  );
}
