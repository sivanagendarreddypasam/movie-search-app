/// <reference types="vite/client" />
import axios from 'axios';

const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export interface Movie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
  imdbRating?: string;
  Plot?: string;
  Runtime?: string;
  Genre?: string;
}

export interface SearchResponse {
  Search: Movie[];
  totalResults: string;
  Response: string;
  Error?: string;
}

export const searchMovies = async (query: string, page: number = 1): Promise<SearchResponse> => {
  if (!OMDB_API_KEY) {
    throw new Error('OMDB API key is missing. Please set VITE_OMDB_API_KEY in your environment variables.');
  }

  const response = await axios.get<SearchResponse>(BASE_URL, {
    params: {
      apikey: OMDB_API_KEY,
      s: query,
      page: page,
    },
  });

  return response.data;
};

export const getMovieDetails = async (id: string): Promise<Movie> => {
  if (!OMDB_API_KEY) {
    throw new Error('OMDB API key is missing. Please set VITE_OMDB_API_KEY in your environment variables.');
  }

  const response = await axios.get<Movie>(BASE_URL, {
    params: {
      apikey: OMDB_API_KEY,
      i: id,
      plot: 'short',
    },
  });

  return response.data;
};
