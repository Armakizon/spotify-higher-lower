'use client';

import { useState } from 'react';

interface ArtistSearchProps {
  onSearch: (query: string) => void;
  loading: boolean;
}

export default function ArtistSearch({ onSearch, loading }: ArtistSearchProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="artist-search" className="block text-sm font-medium text-gray-300 mb-2">
            Enter Artist Name or ID
          </label>
          <input
            id="artist-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., The Weeknd or 1Xyo4x8dX95kPi6rQ5SAZ7Y"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-spotify-green focus:border-transparent"
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="w-full bg-spotify-green hover:bg-spotify-light disabled:bg-gray-600 disabled:cursor-not-allowed text-black font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
        >
          {loading ? 'Searching...' : 'Start Game'}
        </button>
      </form>
    </div>
  );
}
