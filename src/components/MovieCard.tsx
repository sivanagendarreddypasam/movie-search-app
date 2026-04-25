import React from 'react';
import { Play, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Movie } from '../api/omdb';

interface MovieCardProps {
  movie: Movie;
  onWatchTrailer: (movie: Movie) => void;
  index: number;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onWatchTrailer, index }) => {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A';
  const posterUrl = hasPoster ? movie.Poster : 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-zinc-900/80 border border-white/5 shadow-xl backdrop-blur-sm"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-800">
        <img
          src={posterUrl}
          alt={movie.Title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80" />
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-black/40 backdrop-blur-[2px]">
          <button
            onClick={() => onWatchTrailer(movie)}
            className="flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-red-700 active:scale-95"
          >
            <Play className="h-5 w-5 fill-current" />
            Trailer
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="line-clamp-2 text-lg font-bold leading-tight text-white mb-1">
            {movie.Title}
          </h3>
          <div className="flex items-center justify-between text-sm text-gray-400 mt-2">
            <span className="font-medium px-2 py-1 bg-white/10 rounded-md">{movie.Year}</span>
            <span className="capitalize">{movie.Type}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieCard;
