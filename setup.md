# Quick Setup Guide

## 1. Install Node.js
If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org/)

## 2. Install Dependencies
```bash
cd spotify-higher-lower
npm install
```

## 3. Get Spotify API Credentials
1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Click "Create App"
3. Fill in app details (name, description)
4. Copy your Client ID and Client Secret

## 4. Create Environment File
Create a file named `.env.local` in the project root with:
```
SPOTIFY_CLIENT_ID=your_client_id_here
SPOTIFY_CLIENT_SECRET=your_client_secret_here
```

## 5. Run the App
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## 6. Deploy to Vercel (Optional)
1. Push to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

That's it! 🎉
