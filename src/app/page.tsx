'use client';

import { useState, useEffect } from 'react';
import StockInput from "@/components/StockInput";
import StockList from "@/components/StockList";
import NewsFeed from "@/components/NewsFeed";

interface Stock {
  ticker: string;
}

export default function Home() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [error, setError] = useState<string | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        // The backend is running on a different port, so we need to provide the full URL.
        const response = await fetch(`${API_URL}/stocks`);
        if (!response.ok) {
          throw new Error('Failed to fetch stocks');
        }
        const data: Stock[] = await response.json();
        setStocks(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      }
    };

    fetchStocks();
  }, [API_URL]);

  const addStock = async (ticker: string) => {
    try {
      const response = await fetch(`${API_URL}/stocks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ticker }),
      });
      if (response.status === 409) {
        // Stock already exists, this is not a critical error, maybe just log it.
        console.log("Stock already in watchlist");
        return;
      }
      if (!response.ok) {
        throw new Error('Failed to add stock');
      }
      const newStock = await response.json();
      setStocks(prevStocks => [...prevStocks, newStock]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  };

  const deleteStock = async (ticker: string) => {
    try {
      const response = await fetch(`${API_URL}/stocks/${ticker}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete stock');
      }
      setStocks(prevStocks => prevStocks.filter(stock => stock.ticker !== ticker));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <header className="bg-gray-800 p-4 shadow-md">
        <h1 className="text-3xl font-bold text-center text-cyan-400">My Stock News</h1>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        {error && <p className="text-red-500 text-center mb-4">Error: {error}</p>}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 bg-gray-800 rounded-lg p-6 h-fit">
            <h2 className="text-2xl font-semibold mb-4">Watchlist</h2>
            <div className="mb-6">
              <StockInput onAddStock={addStock} />
            </div>
            <StockList stocks={stocks} onDeleteStock={deleteStock} />
          </div>

          <div className="md:col-span-2 bg-gray-800 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">News Feed</h2>
            <NewsFeed stocks={stocks} />
          </div>
        </div>
      </main>
    </div>
  );
}

