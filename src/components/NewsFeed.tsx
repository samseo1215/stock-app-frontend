'use client';

import { useState, useEffect } from 'react';

interface Stock {
  ticker: string;
}

interface Article {
  title: string;
  source: string;
  summary: string;
  url: string;
  imageUrl: string | null;
  publishedAt: string;
}

interface NewsFeedProps {
  stocks: Stock[];
}

export default function NewsFeed({ stocks }: NewsFeedProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

  useEffect(() => {
    if (stocks.length === 0) {
      setLoading(false);
      setArticles([]);
      return;
    }

    const fetchNews = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_URL}/news`);
        if (!response.ok) {
          throw new Error('Failed to fetch news');
        }
        const data: Article[] = await response.json();
        setArticles(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [stocks, API_URL]); // Refetch when stocks change

  if (loading) {
    return <p className="text-gray-400 text-center">Loading news...</p>;
  }

  if (error) {
    return <p className="text-red-500 text-center">Error: {error}</p>;
  }

  if (articles.length === 0) {
    return <p className="text-gray-500 text-center">No news found for your watchlist.</p>;
  }

  return (
    <div className="space-y-6">
      {articles.map((article, index) => (
        <a href={article.url} target="_blank" rel="noopener noreferrer" key={index} className="block bg-gray-700 rounded-lg p-5 transition-all hover:bg-gray-600">
          {article.imageUrl && (
            <img src={article.imageUrl} alt={article.title} className="rounded-md w-full h-48 object-cover mb-4" />
          )}
          <div className="flex items-center mb-2">
            <h3 className="text-xl font-bold text-white">{article.title}</h3>
          </div>
          <p className="text-gray-400 mb-3 text-sm">{article.source} - {new Date(article.publishedAt).toLocaleDateString()}</p>
          <p className="text-gray-300">{article.summary}</p>
        </a>
      ))}
    </div>
  );
}
