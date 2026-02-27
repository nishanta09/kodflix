import axios from 'axios';

const TMDB_API_KEY = 'eb33f58d10ba9797fef3479b631f0aaa';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
    language: 'en-US',
  },
});

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
}

export interface MovieResponse {
  results: Movie[];
  total_results: number;
  total_pages: number;
  page: number;
}

export const tmdbService = {
  getTrendingMovies: async (): Promise<MovieResponse> => {
    const response = await tmdbApi.get('/trending/movie/week');
    return response.data;
  },

  getPopularMovies: async (): Promise<MovieResponse> => {
    const response = await tmdbApi.get('/movie/popular');
    return response.data;
  },

  getTopRatedMovies: async (): Promise<MovieResponse> => {
    const response = await tmdbApi.get('/movie/top_rated');
    return response.data;
  },

  getUpcomingMovies: async (): Promise<MovieResponse> => {
    const response = await tmdbApi.get('/movie/upcoming');
    return response.data;
  },

  getMovieChanges: async (): Promise<any> => {
    const response = await tmdbApi.get('/movie/changes');
    return response.data;
  },

  getMovieDetails: async (movieId: number): Promise<Movie> => {
    const response = await tmdbApi.get(`/movie/${movieId}`);
    return response.data;
  },

  getImageUrl: (path: string, size: string = 'w500'): string => {
    return `https://image.tmdb.org/t/p/${size}${path}`;
  },
};
