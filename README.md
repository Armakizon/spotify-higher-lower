# 🎵 Spotify Higher or Lower

A fun web game where you guess if the next song is higher or lower in popularity! Built with Next.js, TypeScript, and the Spotify Web API.

## 🚀 Features

- Search for any artist by name or Spotify ID
- Play the Higher or Lower game with their top tracks
- Clean, responsive UI with TailwindCSS
- Real-time scoring and game state management
- Deploy-ready for Vercel or Netlify

## 🛠️ Setup

### Prerequisites

- Node.js 18+ 
- A Spotify Developer Account

### 1. Get Spotify API Credentials

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new app
3. Note down your `Client ID` and `Client Secret`

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
SPOTIFY_CLIENT_ID=your_client_id_here
SPOTIFY_CLIENT_SECRET=your_client_secret_here
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 🎮 How to Play

1. Enter an artist name or Spotify ID
2. The game shows you the first song with its popularity score (0-100)
3. The next song appears with only its title and album cover
4. Guess if the next song's popularity is higher or lower
5. See if you're right and continue to the next round!
6. Try to get the highest score possible!

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `SPOTIFY_CLIENT_ID`
   - `SPOTIFY_CLIENT_SECRET`
4. Deploy!

### Netlify

1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify
3. Add environment variables in Netlify dashboard

## 🏗️ Project Structure

```
src/
├── app/
│   ├── api/artist/route.ts    # Spotify API endpoint
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main page
├── components/
│   ├── ArtistSearch.tsx       # Artist search form
│   ├── GameBoard.tsx          # Main game interface
│   └── GameCard.tsx           # Song display card
└── lib/
    ├── game.ts                # Game logic
    └── spotify.ts             # Spotify API client
```

## 🎯 Game Logic

- Tracks are shuffled randomly for each game
- Each round shows current song with popularity score
- Next song shows only title and album cover
- Player guesses higher or lower
- Score increases for correct guesses
- Game ends when all tracks are used

## 🔧 Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **Spotify Web API** - Music data
- **Axios** - HTTP client

## 📝 License

MIT License - feel free to use this project for learning or as a starting point!

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

---

Made with ❤️ and the Spotify Web API
