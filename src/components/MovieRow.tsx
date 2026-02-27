import React from 'react';
import { Movie } from '../services/tmdb';

interface MovieRowProps {
  title: string;
  movies: Movie[];
}

const MovieRow: React.FC<MovieRowProps> = ({ title, movies }) => {
  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-4 px-8">{title}</h2>
      <div className="flex overflow-x-auto overflow-y-hidden scrollbar-hide px-8 pb-4 space-x-4">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="flex-none w-48 h-72 rounded-lg overflow-hidden cursor-pointer transform transition-transform duration-200 hover:scale-105"
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://via.placeholder.com/300x450?text=No+Image';
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieRow;
