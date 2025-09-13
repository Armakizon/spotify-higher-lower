'use client';

import { useState, useEffect } from 'react';
import { HigherLowerGame, GameTrack, GameState } from '@/lib/game';
import GameCard from './GameCard';

interface GameBoardProps {
  tracks: GameTrack[];
  artistName: string;
  onGameEnd: (finalScore: number) => void;
  onRestart: () => void;
}

export default function GameBoard({ tracks, artistName, onGameEnd, onRestart }: GameBoardProps) {
  const [game, setGame] = useState<HigherLowerGame | null>(null);
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [lastGuess, setLastGuess] = useState<'higher' | 'lower' | null>(null);

  useEffect(() => {
    if (tracks.length > 0) {
      const newGame = new HigherLowerGame(tracks);
      setGame(newGame);
      setGameState(newGame.getState());
    }
  }, [tracks]);

  const handleGuess = (guess: 'higher' | 'lower') => {
    if (!game || !gameState) return;

    setLastGuess(guess);
    const isCorrect = game.makeGuess(guess);
    const newState = game.getState();
    setGameState(newState);
    setShowResult(true);

    if (newState.gameOver) {
      setTimeout(() => {
        onGameEnd(newState.score);
      }, 2000);
    } else {
      setTimeout(() => {
        setShowResult(false);
        setLastGuess(null);
      }, 2000);
    }
  };

  if (!game || !gameState) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-white">Loading game...</div>
      </div>
    );
  }

  const currentTrack = game.getCurrentTrack();
  const nextTrack = game.getNextTrack();

  if (!currentTrack || !nextTrack) {
    return (
      <div className="text-center text-white">
        <p>Not enough tracks to play the game.</p>
        <button
          onClick={onRestart}
          className="mt-4 bg-spotify-green hover:bg-spotify-light text-black font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
        >
          Try Another Artist
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">
          Higher or Lower: {artistName}
        </h2>
        <div className="flex items-center justify-center space-x-4 text-sm text-gray-300">
          <span>Score: {gameState.score}</span>
          <span>•</span>
          <span>Round: {gameState.currentTrackIndex + 1} of {tracks.length - 1}</span>
        </div>
      </div>

      {/* Game Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Current Track */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Current Song</h3>
          <GameCard
            track={currentTrack}
            showPopularity={true}
            isCurrent={true}
          />
        </div>

        {/* Next Track */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Next Song</h3>
          <GameCard
            track={nextTrack}
            showPopularity={showResult}
            isNext={true}
          />
        </div>
      </div>

      {/* Result Display */}
      {showResult && lastGuess && (
        <div className="text-center">
          <div className={`inline-flex items-center px-6 py-3 rounded-lg text-lg font-semibold ${
            gameState.lastResult === 'correct' 
              ? 'bg-green-600 text-white' 
              : 'bg-red-600 text-white'
          }`}>
            {gameState.lastResult === 'correct' ? '✓ Correct!' : '✗ Incorrect!'}
            <span className="ml-2">
              Next song popularity: {nextTrack.popularity}
            </span>
          </div>
        </div>
      )}

      {/* Game Controls */}
      {!showResult && !gameState.gameOver && (
        <div className="text-center space-y-4">
          <p className="text-white text-lg">
            Is the next song's popularity higher or lower?
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => handleGuess('higher')}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-200 text-lg"
            >
              Higher
            </button>
            <button
              onClick={() => handleGuess('lower')}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-200 text-lg"
            >
              Lower
            </button>
          </div>
        </div>
      )}

      {/* Game Over */}
      {gameState.gameOver && (
        <div className="text-center space-y-4">
          <div className="bg-gray-800 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Game Over!</h3>
            <p className="text-lg text-gray-300 mb-6">
              Final Score: {gameState.score} out of {tracks.length - 1}
            </p>
            <button
              onClick={onRestart}
              className="bg-spotify-green hover:bg-spotify-light text-black font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
