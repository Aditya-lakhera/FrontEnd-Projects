import React from 'react'
import Searchbar from './Searchbar'
import CartIcon from '../assets/cartIcon';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';



const Navbar = () => {
  const cartProducts = useSelector((state) => state.product.cartProducts);
  const cartProductCount = Object.values(cartProducts).reduce(
    (total, product) => total + product.quantity,
    0
  );

  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="shrink-0">
          <Link to="/" className="flex items-center gap-2">
          <p className="text-2xl font-bold tracking-tight text-gray-900">
            Nova<span className="text-blue-600">Edge</span>
          </p>
          </Link>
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
            <Link to="/cart" className="flex items-center gap-2">
              <span className="relative">
                <CartIcon />
                {cartProductCount > 0 && (
                  <span
                    aria-label={`${cartProductCount} products in cart`}
                    className="absolute -right-3 -top-3 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold leading-none text-white ring-2 ring-white"
                  >
                    {cartProductCount}
                  </span>
                )}
              </span>
              <span className="hidden font-medium sm:inline">Cart</span>
            </Link>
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