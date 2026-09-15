import React, { useEffect, useState } from 'react';
import SearchIcon from '../assets/searchIcon';
import { Link } from 'react-router-dom';

const Searchbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const query = searchQuery.trim();

    if (!query) {
      setSearchResults([]);
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => { //Debouncing the search input to avoid excessive API calls
      try {
        setLoading(true);

        const response = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const jsonData = await response.json();
        setSearchResults(jsonData.products);
      } catch (error) {
        console.error('Search error:', error);
        setSearchResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <div className="relative w-full">
      {/* Search Input */}
      <input
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        type="text"
        placeholder="Search products, brands and more..."
        className="w-full rounded-full border border-gray-300 bg-gray-50 py-2.5 pl-5 pr-12
        text-sm text-gray-900 outline-none transition placeholder:text-gray-400
        focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
      />

      {/* Search Button */}
      <button
        type="button"
        className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2
        items-center justify-center rounded-full bg-blue-600 text-white
        transition hover:bg-blue-700"
      >
        <SearchIcon
          strokeWidth={2}
          stroke="currentColor"
          className="h-4 w-4"
        />
      </button>

      {/* Search Results */}
      {searchQuery.trim() !== '' && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden
          rounded-xl border border-gray-200 bg-white shadow-lg">

          {loading && (
            <div className="px-5 py-4 text-sm text-gray-500">
              Searching...
            </div>
          )}

          {!loading && searchResults.length === 0 && (
            <div className="px-5 py-4 text-sm text-gray-500">
              No products found
            </div>
          )}

          {!loading &&
            searchResults.map((product) => (
              <Link to={`/products/${product.id}`}
                key={product.id}
                className="flex cursor-pointer items-center gap-3 border-b border-gray-100
                px-3 py-3 transition hover:bg-gray-50 last:border-b-0"
              >
                <img
                  src={product.thumbnail || product.images?.[0] || 'https://placehold.co/80x80?text=No+Image'}
                  alt={product.title}
                  className="h-12 w-12 rounded-md object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900">
                    {product.title}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    ${product.price}
                  </p>
                </div>
              </Link>
            ))}
        </div>
      )}
    </div>
  );
};

export default Searchbar;
