'use client';

interface Stock {
  ticker: string;
}

interface StockListProps {
  stocks: Stock[];
  onDeleteStock: (ticker: string) => Promise<void>;
}

export default function StockList({ stocks, onDeleteStock }: StockListProps) {

  const handleDelete = async (ticker: string) => {
    await onDeleteStock(ticker);
  };

  if (stocks.length === 0) {
    return <p className="text-gray-500 text-center mt-6">Your watchlist is empty.</p>;
  }

  return (
    <ul className="space-y-3 mt-6">
      {stocks.map(({ ticker }) => (
        <li
          key={ticker}
          className="bg-gray-700 rounded-md p-3 flex justify-between items-center transition-all hover:bg-gray-600 animate-fade-in"
        >
          <span className="font-mono font-medium text-lg text-white">{ticker}</span>
          <button 
            onClick={() => handleDelete(ticker)}
            className="text-red-400 hover:text-red-300 font-semibold text-sm"
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}
