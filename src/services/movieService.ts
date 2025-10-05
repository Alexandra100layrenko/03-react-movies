import axios from 'axios';
import type { AxiosResponse } from 'axios';
import type { Movie } from '../types/movie';

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const response: AxiosResponse<{ results: Movie[] }> = await api.get(
    '/search/movie', {
    params: { query, language: 'en-US', include_adult: false},
  });
  return response.data.results;
};
