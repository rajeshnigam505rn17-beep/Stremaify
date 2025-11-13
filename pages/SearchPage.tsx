
import React, { useState, useEffect } from 'react';
import { MOCK_CONTENT } from '../constants';
import { ContentItem } from '../types';
import MovieCard from '../components/MovieCard';
import SearchIcon from '../components/icons/SearchIcon';

interface SearchPageProps {
  onSelectContent: (item: ContentItem) => void;
  myList: number[];
  onToggleMyList: (id: number) => void;
}

// Dynamically populate filter options from mock data
const allGenres = [...new Set(MOCK_CONTENT.flatMap(item => item.genre))].sort();
const allYears = [...new Set(MOCK_CONTENT.map(item => item.releaseYear))].sort((a, b) => b - a); // Descending
const allActors = [...new Set(MOCK_CONTENT.flatMap(item => item.cast))].sort();

const SearchPage: React.FC<SearchPageProps> = ({ onSelectContent, myList, onToggleMyList }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ContentItem[]>([]);
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [hasSearched, setHasSearched] = useState(false);
  
  // Filter states
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedType, setSelectedType] = useState<'movie' | 'series' | ''>('');
  const [selectedActor, setSelectedActor] = useState('');


  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300); // 300ms debounce delay

    return () => {
      clearTimeout(handler);
    };
  }, [query]);

  useEffect(() => {
    const isSearching = debouncedQuery.trim() !== '' || selectedGenre !== '' || selectedYear !== '' || selectedType !== '' || selectedActor !== '';
    setHasSearched(isSearching);

    if (!isSearching) {
      setResults([]);
      return;
    }

    let searchResults = MOCK_CONTENT;

    if (debouncedQuery.trim() !== '') {
        searchResults = searchResults.filter(item =>
            item.title.toLowerCase().includes(debouncedQuery.toLowerCase())
        );
    }
    if (selectedGenre !== '') {
        searchResults = searchResults.filter(item => item.genre.includes(selectedGenre));
    }
    if (selectedYear !== '') {
      searchResults = searchResults.filter(item => item.releaseYear === parseInt(selectedYear, 10));
    }
    if (selectedType !== '') {
      searchResults = searchResults.filter(item => item.type === selectedType);
    }
    if (selectedActor !== '') {
        searchResults = searchResults.filter(item => item.cast.includes(selectedActor));
    }
    
    setResults(searchResults);
  }, [debouncedQuery, selectedGenre, selectedYear, selectedType, selectedActor]);
  
  const handleReset = () => {
    setQuery('');
    setSelectedGenre('');
    setSelectedYear('');
    setSelectedType('');
    setSelectedActor('');
  };

  const selectClassName = "w-full md:w-auto bg-brand-gray border-2 border-transparent focus:border-brand-red focus:ring-0 text-white rounded-full py-3 pl-4 pr-10 text-lg outline-none transition appearance-none cursor-pointer";
  const selectWrapperClassName = "relative";
  const selectArrowClassName = "absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none";

  return (
    <div className="container mx-auto p-4 md:p-8 min-h-screen pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="relative mb-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title..."
            className="w-full bg-brand-gray border-2 border-transparent focus:border-brand-red focus:ring-0 text-white placeholder-gray-400 rounded-full py-3 pl-12 pr-4 text-lg outline-none transition"
            aria-label="Search content"
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true">
            <SearchIcon className="w-6 h-6 text-gray-400" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <div className={selectWrapperClassName}>
                <select value={selectedType} onChange={e => setSelectedType(e.target.value as any)} className={selectClassName} aria-label="Filter by content type">
                    <option value="">All Types</option>
                    <option value="movie">Movies</option>
                    <option value="series">Series</option>
                </select>
                <div className={selectArrowClassName}><svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path></svg></div>
            </div>
            <div className={selectWrapperClassName}>
                <select value={selectedGenre} onChange={(e) => setSelectedGenre(e.target.value)} className={selectClassName} aria-label="Filter by genre">
                    <option value="">All Genres</option>
                    {allGenres.map(genre => <option key={genre} value={genre}>{genre}</option>)}
                </select>
                 <div className={selectArrowClassName}><svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path></svg></div>
            </div>
            <div className={selectWrapperClassName}>
                <select value={selectedActor} onChange={(e) => setSelectedActor(e.target.value)} className={selectClassName} aria-label="Filter by actor">
                    <option value="">All Actors</option>
                    {allActors.map(actor => <option key={actor} value={actor}>{actor}</option>)}
                </select>
                 <div className={selectArrowClassName}><svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path></svg></div>
            </div>
             <div className={selectWrapperClassName}>
                <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} className={selectClassName} aria-label="Filter by release year">
                    <option value="">All Years</option>
                    {allYears.map(year => <option key={year} value={year}>{year}</option>)}
                </select>
                <div className={selectArrowClassName}><svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path></svg></div>
            </div>
             <button onClick={handleReset} className="text-white px-6 py-3 bg-brand-gray hover:bg-gray-700 rounded-full transition text-lg">Reset</button>
        </div>
      </div>

      <div role="region" aria-live="polite">
        {hasSearched ? (
          results.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
              {results.map(item => (
                <MovieCard 
                  key={item.id} 
                  item={item} 
                  onSelect={onSelectContent}
                  myList={myList}
                  onToggleMyList={onToggleMyList}
                />
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-400 py-20">
              <h2 className="text-2xl font-bold mb-2">No results found</h2>
              <p>Try adjusting your search or filters.</p>
            </div>
          )
        ) : (
          <div className="text-center text-gray-400 py-20">
            <h2 className="text-2xl font-bold mb-2">Find your next favorite show</h2>
            <p>Search for movies, series, and more.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
