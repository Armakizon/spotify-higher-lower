'use client';

import { GameTrack } from '@/lib/game';

interface GameCardProps {
  track: GameTrack;
  showPopularity?: boolean;
  isCurrent?: boolean;
  isNext?: boolean;
  className?: string;
}

export default function GameCard({ 
  track, 
  showPopularity = false, 
  isCurrent = false, 
  isNext = false,
  className = '' 
}: GameCardProps) {
  return (
    <div className={`bg-gray-800 rounded-xl p-6 shadow-lg ${className}`}>
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          {track.album.image ? (
            <img
              src={track.album.image}
              alt={`${track.album.name} cover`}
              className="w-16 h-16 rounded-lg object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-lg bg-gray-700 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-white truncate">
            {track.name}
          </h3>
          <p className="text-sm text-gray-400 truncate">
            {track.artists.join(', ')}
          </p>
          <p className="text-xs text-gray-500 truncate">
            {track.album.name}
          </p>
          {showPopularity && (
            <div className="mt-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-spotify-green text-black">
                Popularity: {track.popularity}
              </span>
            </div>
          )}
          {isCurrent && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-600 text-white mt-2">
              Current Song
            </span>
          )}
          {isNext && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-600 text-white mt-2">
              Next Song
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
