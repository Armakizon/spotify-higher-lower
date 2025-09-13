'use client';

import { useState } from 'react';
import ArtistSearch from '@/components/ArtistSearch';
import GameBoard from '@/components/GameBoard';
import { GameTrack } from '@/lib/game';

interface ArtistData {
  artist: {
    id: string;
    name: string;
    images: Array<{
      url: string;
      height: number;
      width: number;
    }>;
  };
  tracks: GameTrack[];
}

export default function Home() {
  const [gameData, setGameData] = useState<ArtistData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gameStarted, setGameStarted] = useState(false);

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/artist?q=${encodeURIComponent(query)}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch artist data');
      }

      if (data.tracks.length < 2) {
        throw new Error('Artist must have at least 2 tracks to play the game');
      }

      setGameData(data);
      setGameStarted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleGameEnd = (finalScore: number) => {
    // Game ended, could add analytics or celebration here
    console.log(`Game ended with score: ${finalScore}`);
  };

  const handleRestart = () => {
    setGameData(null);
    setGameStarted(false);
    setError(null);
  };

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            🎵 Spotify Higher or Lower
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Guess if the next song is higher or lower in popularity! 
            Enter an artist name or ID to get started.
          </p>
        </div>

        {/* Main Content */}
        {!gameStarted ? (
          <div className="flex flex-col items-center space-y-8">
            <ArtistSearch onSearch={handleSearch} loading={loading} />
            
            {error && (
              <div className="bg-red-600 text-white px-6 py-4 rounded-lg max-w-md text-center">
                {error}
              </div>
            )}

            {/* Instructions */}
            <div className="max-w-2xl text-center text-gray-300 space-y-4">
              <h2 className="text-2xl font-semibold text-white">How to Play</h2>
              <div className="grid md:grid-cols-3 gap-6 text-sm">
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="text-2xl mb-2">1️⃣</div>
                  <p>Enter an artist name or Spotify ID</p>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="text-2xl mb-2">2️⃣</div>
                  <p>See the first song's popularity score</p>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="text-2xl mb-2">3️⃣</div>
                  <p>Guess if the next song is higher or lower!</p>
                </div>
              </div>
            </div>
          </div>
        ) : gameData ? (
          <GameBoard
            tracks={gameData.tracks}
            artistName={gameData.artist.name}
            onGameEnd={handleGameEnd}
            onRestart={handleRestart}
          />
        ) : null}
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-400 text-sm">
        <p>
          Powered by the Spotify Web API • 
          <a 
            href="https://developer.spotify.com/documentation/web-api/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-spotify-green hover:text-spotify-light ml-1"
          >
            Learn more
          </a>
        </p>
      </footer>
    </main>
  );
}
