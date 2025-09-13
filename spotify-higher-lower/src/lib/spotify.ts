import axios from 'axios';

export interface Track {
  id: string;
  name: string;
  popularity: number;
  album: {
    images: Array<{
      url: string;
      height: number;
      width: number;
    }>;
    name: string;
  };
  artists: Array<{
    name: string;
  }>;
}

export interface Artist {
  id: string;
  name: string;
  images: Array<{
    url: string;
    height: number;
    width: number;
  }>;
}

class SpotifyAPI {
  private accessToken: string | null = null;
  private tokenExpiry: number = 0;

  private async getAccessToken(): Promise<string> {
    if (this.accessToken && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }

    const clientId = process.env.SPOTIFY_CLIENT_ID;
    const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      throw new Error('Spotify credentials not configured');
    }

    const response = await axios.post('https://accounts.spotify.com/api/token', 
      'grant_type=client_credentials',
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Authorization': `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`
        }
      }
    );

    this.accessToken = response.data.access_token;
    this.tokenExpiry = Date.now() + (response.data.expires_in * 1000) - 60000; // 1 minute buffer

    return this.accessToken;
  }

  async searchArtist(query: string): Promise<Artist | null> {
    try {
      const token = await this.getAccessToken();
      const response = await axios.get('https://api.spotify.com/v1/search', {
        headers: {
          'Authorization': `Bearer ${token}`
        },
        params: {
          q: query,
          type: 'artist',
          limit: 1
        }
      });

      const artists = response.data.artists.items;
      return artists.length > 0 ? artists[0] : null;
    } catch (error) {
      console.error('Error searching for artist:', error);
      return null;
    }
  }

  async getArtistTopTracks(artistId: string): Promise<Track[]> {
    try {
      const token = await this.getAccessToken();
      const response = await axios.get(`https://api.spotify.com/v1/artists/${artistId}/top-tracks`, {
        headers: {
          'Authorization': `Bearer ${token}`
        },
        params: {
          market: 'US'
        }
      });

      return response.data.tracks;
    } catch (error) {
      console.error('Error fetching artist top tracks:', error);
      return [];
    }
  }

  async getArtistById(artistId: string): Promise<Artist | null> {
    try {
      const token = await this.getAccessToken();
      const response = await axios.get(`https://api.spotify.com/v1/artists/${artistId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error fetching artist by ID:', error);
      return null;
    }
  }
}

export const spotifyAPI = new SpotifyAPI();
