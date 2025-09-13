export interface GameTrack {
  id: string;
  name: string;
  popularity: number;
  album: {
    name: string;
    image: string | null;
  };
  artists: string[];
}

export interface GameState {
  tracks: GameTrack[];
  currentTrackIndex: number;
  score: number;
  gameOver: boolean;
  lastGuess: 'higher' | 'lower' | null;
  lastResult: 'correct' | 'incorrect' | null;
}

export class HigherLowerGame {
  private state: GameState;

  constructor(tracks: GameTrack[]) {
    this.state = {
      tracks: this.shuffleTracks(tracks),
      currentTrackIndex: 0,
      score: 0,
      gameOver: false,
      lastGuess: null,
      lastResult: null,
    };
  }

  private shuffleTracks(tracks: GameTrack[]): GameTrack[] {
    const shuffled = [...tracks];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  getCurrentTrack(): GameTrack | null {
    return this.state.tracks[this.state.currentTrackIndex] || null;
  }

  getNextTrack(): GameTrack | null {
    return this.state.tracks[this.state.currentTrackIndex + 1] || null;
  }

  makeGuess(guess: 'higher' | 'lower'): boolean {
    const currentTrack = this.getCurrentTrack();
    const nextTrack = this.getNextTrack();

    if (!currentTrack || !nextTrack) {
      this.state.gameOver = true;
      return false;
    }

    this.state.lastGuess = guess;
    
    const isCorrect = guess === 'higher' 
      ? nextTrack.popularity > currentTrack.popularity
      : nextTrack.popularity < currentTrack.popularity;

    this.state.lastResult = isCorrect ? 'correct' : 'incorrect';
    
    if (isCorrect) {
      this.state.score++;
    }

    this.state.currentTrackIndex++;

    if (this.state.currentTrackIndex >= this.state.tracks.length - 1) {
      this.state.gameOver = true;
    }

    return isCorrect;
  }

  getState(): GameState {
    return { ...this.state };
  }

  reset(tracks: GameTrack[]): void {
    this.state = {
      tracks: this.shuffleTracks(tracks),
      currentTrackIndex: 0,
      score: 0,
      gameOver: false,
      lastGuess: null,
      lastResult: null,
    };
  }
}
