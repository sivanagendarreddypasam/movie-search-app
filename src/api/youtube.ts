/// <reference types="vite/client" />
import axios from 'axios';

const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const BASE_URL = 'https://www.googleapis.com/youtube/v3/search';

export interface YouTubeSearchResponse {
  items: {
    id: {
      videoId: string;
    };
    snippet: {
      title: string;
      description: string;
      thumbnails: {
        high: {
          url: string;
        };
      };
    };
  }[];
}

export const searchTrailer = async (movieTitle: string, year: string): Promise<string | null> => {
  if (!YOUTUBE_API_KEY) {
    throw new Error('YouTube API key is missing. Please set VITE_YOUTUBE_API_KEY in your environment variables.');
  }

  try {
    const query = `${movieTitle} ${year} official trailer`;
    const response = await axios.get<YouTubeSearchResponse>(BASE_URL, {
      params: {
        part: 'snippet',
        q: query,
        key: YOUTUBE_API_KEY,
        type: 'video',
        maxResults: 1,
      },
    });

    if (response.data.items && response.data.items.length > 0) {
      return response.data.items[0].id.videoId;
    }
    return null;
  } catch (error) {
    console.error('Error fetching trailer:', error);
    return null;
  }
};
