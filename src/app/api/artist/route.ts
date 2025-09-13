import { NextRequest, NextResponse } from 'next/server';
import { spotifyAPI } from '@/lib/spotify';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
  }

  try {
    // Check if query is an artist ID (starts with alphanumeric characters)
    const isArtistId = /^[a-zA-Z0-9]+$/.test(query);
    
    let artist;
    if (isArtistId) {
      artist = await spotifyAPI.getArtistById(query);
    } else {
      artist = await spotifyAPI.searchArtist(query);
    }

    if (!artist) {
      return NextResponse.json({ error: 'Artist not found' }, { status: 404 });
    }

    const tracks = await spotifyAPI.getArtistTopTracks(artist.id);

    return NextResponse.json({
      artist,
      tracks: tracks.map(track => ({
        id: track.id,
        name: track.name,
        popularity: track.popularity,
        album: {
          name: track.album.name,
          image: track.album.images[0]?.url || null
        },
        artists: track.artists.map(a => a.name)
      }))
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch artist data' }, { status: 500 });
  }
}
