import axios from 'axios';
import type { Movie } from '../types/movie';

export interface MovieSearchResponse {
  results: Movie[];
}

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const response = await api.get<MovieSearchResponse>(
    '/search/movie', {
    params: { query, language: 'en-US', include_adult: false},
  });
  return response.data.results;
};
