import React from 'react'
import Searchbar from './Searchbar'



const Navbar = () => {
  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex-shrink-0">
          <p className="text-2xl font-bold tracking-tight text-gray-900">
            Nova<span className="text-blue-600">Edge</span>
          </p>
        </div>

        {/* Search */}
        <div className="mx-8 hidden max-w-xl flex-1 md:block">
          <Searchbar />
        </div>

        {/* Cart */}
        <div className="flex items-center">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 transition hover:bg-gray-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.086.836L5.4 6m0 0h14.85c.706 0 1.22.668 1.027 1.347l-1.5 5.25a1.125 1.125 0 01-1.083.816H8.25a1.125 1.125 0 01-1.083-.816L5.4 6zM8.25 17.25h.008v.008H8.25v-.008zm9.75 0h.008v.008H18v-.008z"
              />
            </svg>
            <span className="hidden font-medium sm:inline">Cart</span>
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="px-4 pb-4 md:hidden">
        <Searchbar />
      </div>
    </nav>
  );
};

export default Navbar;