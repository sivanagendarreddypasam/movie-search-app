import { useState, useEffect, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Film, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import TrailerModal from '../components/TrailerModal';
import SkeletonCard from '../components/SkeletonCard';
import { searchMovies, Movie } from '../api/omdb';
import { searchTrailer } from '../api/youtube';

export default function Home() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTrailerId, setSelectedTrailerId] = useState<string | null>(null);
  const [selectedMovieTitle, setSelectedMovieTitle] = useState('');
  const [isTrailerLoading, setIsTrailerLoading] = useState(false);

  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: '200px',
  });

  const fetchMovies = useCallback(async (searchQuery: string, pageNum: number, isNewSearch: boolean = false) => {
    if (!searchQuery) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await searchMovies(searchQuery, pageNum);
      
      if (data.Response === 'True') {
        setMovies(prev => isNewSearch ? data.Search : [...prev, ...data.Search]);
        setTotalResults(parseInt(data.totalResults, 10));
      } else {
        if (isNewSearch) {
          setMovies([]);
          setTotalResults(0);
          setError(data.Error || 'No movies found.');
        }
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching movies.');
      if (isNewSearch) setMovies([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSearch = (newQuery: string) => {
    if (newQuery === query) return;
    setQuery(newQuery);
    setPage(1);
    fetchMovies(newQuery, 1, true);
  };

  const handleWatchTrailer = async (movie: Movie) => {
    setIsTrailerLoading(true);
    setSelectedMovieTitle(movie.Title);
    
    try {
      const videoId = await searchTrailer(movie.Title, movie.Year);
      setSelectedTrailerId(videoId);
      setIsModalOpen(true);
    } catch (err) {
      console.error('Failed to fetch trailer', err);
      // Still open modal to show error state
      setSelectedTrailerId(null);
      setIsModalOpen(true);
    } finally {
      setIsTrailerLoading(false);
    }
  };

  useEffect(() => {
    if (inView && !isLoading && movies.length < totalResults && query) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchMovies(query, nextPage, false);
    }
  }, [inView, isLoading, movies.length, totalResults, query, page, fetchMovies]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-500/30">
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-red-900/20 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-900/20 blur-[120px] mix-blend-screen" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Hero Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-16 space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500">
              Discover Your Next <br className="hidden sm:block" />
              <span className="text-red-600">Favorite Movie</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Search through millions of movies and TV shows. Watch official trailers instantly in high quality.
            </p>
            
            <div className="pt-4">
              <SearchBar onSearch={handleSearch} isLoading={isLoading && page === 1} />
            </div>
          </motion.div>

          {/* Error State */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center justify-center py-20 text-center space-y-4"
              >
                <div className="p-4 bg-red-500/10 rounded-full">
                  <AlertCircle className="w-12 h-12 text-red-500" />
                </div>
                <h3 className="text-2xl font-semibold text-white">Oops!</h3>
                <p className="text-gray-400 max-w-md">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty State */}
          {!isLoading && !error && movies.length === 0 && query === '' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center space-y-6 opacity-50"
            >
              <Film className="w-24 h-24 text-gray-600" />
              <p className="text-xl text-gray-500 font-medium">Start typing to search for movies...</p>
            </motion.div>
          )}

          {/* Results Grid */}
          {movies.length > 0 && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">
                  Search Results <span className="text-gray-500 text-lg font-normal ml-2">({totalResults})</span>
                </h2>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                <AnimatePresence mode="popLayout">
                  {movies.map((movie, index) => (
                    <MovieCard
                      key={`${movie.imdbID}-${index}`}
                      movie={movie}
                      index={index}
                      onWatchTrailer={handleWatchTrailer}
                    />
                  ))}
                  
                  {/* Loading Skeletons for pagination */}
                  {isLoading && page > 1 && (
                    Array.from({ length: 5 }).map((_, i) => (
                      <SkeletonCard key={`skeleton-${i}`} />
                    ))
                  )}
                </AnimatePresence>
              </div>

              {/* Infinite Scroll Trigger */}
              {!isLoading && movies.length < totalResults && (
                <div ref={ref} className="h-20 flex items-center justify-center w-full">
                  <div className="w-8 h-8 border-4 border-red-600/30 border-t-red-600 rounded-full animate-spin" />
                </div>
              )}
            </div>
          )}

          {/* Initial Loading Skeletons */}
          {isLoading && page === 1 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 mt-12">
              {Array.from({ length: 10 }).map((_, i) => (
                <SkeletonCard key={`initial-skeleton-${i}`} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Trailer Modal */}
      <TrailerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        videoId={selectedTrailerId}
        title={selectedMovieTitle}
      />

      {/* Global Loading Overlay for Trailer */}
      <AnimatePresence>
        {isTrailerLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="w-12 h-12 border-4 border-red-600/30 border-t-red-600 rounded-full animate-spin" />
              <p className="text-lg font-medium text-white animate-pulse">Finding Trailer...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
