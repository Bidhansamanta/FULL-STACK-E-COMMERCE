
import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  Menu,
  X,
  Search,
  Heart,
  ShoppingCart,
  UserRound,
  ShoppingBag,
} from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "New Arrivals", path: "/newarrivals" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const activeStyle = ({ isActive }) =>
    `relative py-2 transition-all duration-300 ${
      isActive
        ? "text-[#D4AF62] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#D4AF62]"
        : "text-gray-300 hover:text-[#D4AF62]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#080808] border-b border-[#D4AF62]/20 shadow-lg">

      {/* Main Navbar */}
      <nav className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-5">

        {/* Logo & Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">

          {/* Hamburger */}
          <button
            onClick={() => {
              setIsMenuOpen(!isMenuOpen);
              setIsSearchOpen(false);
            }}
            className="lg:hidden text-white hover:text-[#D4AF62] transition"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center gap-1.5 sm:gap-2 shrink-0"
            onClick={() => {
              setIsMenuOpen(false);
              setIsSearchOpen(false);
            }}
          >
            <ShoppingBag
              size={28}
              strokeWidth={1.5}
              className="text-[#D4AF62] sm:w-[35px] sm:h-[35px]"
            />

            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white">
              Shop<span className="text-[#D4AF62]">ORA</span>
            </h1>
          </NavLink>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={activeStyle}
            >
              <span className="text-xs xl:text-sm font-medium uppercase tracking-wide">
                {link.name}
              </span>
            </NavLink>
          ))}
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-3 xl:gap-5 shrink-0">

          {/* Desktop Search */}
          <div className="hidden md:flex items-center gap-2 bg-[#1B1B1B] border border-white/10 rounded-full px-3 lg:px-4 py-2.5 w-40 lg:w-48 xl:w-64 focus-within:border-[#D4AF62] transition">
            <Search size={19} className="text-gray-400 shrink-0" />

            <input
              type="text"
              placeholder="Search products..."
              className="w-full min-w-0 bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
            />
          </div>

          {/* Mobile Search Icon */}
          <button
            onClick={() => {
              setIsSearchOpen(!isSearchOpen);
              setIsMenuOpen(false);
            }}
            className="md:hidden text-white hover:text-[#D4AF62] transition"
            aria-label="Toggle search"
            aria-expanded={isSearchOpen}
          >
            {isSearchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          {/* Wishlist */}
          <NavLink
            to="/wishlist"
            className="relative text-white hover:text-[#D4AF62] transition shrink-0"
            aria-label="Wishlist"
          >
            <Heart
              size={20}
              strokeWidth={1.7}
              className="sm:w-[23px] sm:h-[23px]"
            />

            <span className="absolute -top-2 -right-2 bg-[#D4AF62] text-black text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              0
            </span>
          </NavLink>

          {/* Cart */}
          <NavLink
            to="/cart"
            className="relative text-white hover:text-[#D4AF62] transition shrink-0"
            aria-label="Shopping cart"
          >
            <ShoppingCart
              size={21}
              strokeWidth={1.7}
              className="sm:w-6 sm:h-6"
            />

            <span className="absolute -top-2 -right-2 bg-[#D4AF62] text-black text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              0
            </span>
          </NavLink>

          {/* Profile */}
          <NavLink
            to="/profile"
            className="text-white hover:text-[#D4AF62] transition shrink-0"
            aria-label="Profile"
          >
            <UserRound
              size={21}
              strokeWidth={1.7}
              className="sm:w-6 sm:h-6"
            />
          </NavLink>

          {/* Desktop Login & Signup */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3">

            <NavLink
              to="/login"
              className="px-3 xl:px-4 py-2 text-sm font-medium text-[#D4AF62] border border-[#D4AF62] rounded-full hover:bg-[#D4AF62] hover:text-black transition-all duration-300"
            >
              Login
            </NavLink>

            <NavLink
              to="/signup"
              className="px-4 xl:px-5 py-2 text-sm font-semibold text-black bg-[#D4AF62] border border-[#D4AF62] rounded-full hover:bg-transparent hover:text-[#D4AF62] transition-all duration-300"
            >
              Sign Up
            </NavLink>

          </div>
        </div>
      </nav>

      {/* Mobile Search Input */}
      <div
        className={`md:hidden absolute top-full left-0 w-full px-4 bg-[#080808] overflow-hidden transition-all duration-300 ease-in-out ${
          isSearchOpen
            ? "max-h-24 py-4 opacity-100 border-b border-[#D4AF62]/20"
            : "max-h-0 py-0 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 bg-[#1B1B1B] border border-white/10 rounded-lg px-4 py-3 focus-within:border-[#D4AF62] transition">
          <Search size={19} className="text-gray-400 shrink-0" />

          <input
            type="text"
            placeholder="Search products..."
            className="w-full bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "max-h-[650px] opacity-100 border-t border-[#D4AF62]/20"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#101010] px-6 py-5 space-y-5">

          {/* Mobile Links */}
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `block text-sm font-medium uppercase tracking-wider transition ${
                  isActive
                    ? "text-[#D4AF62]"
                    : "text-gray-300 hover:text-[#D4AF62]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Mobile Profile */}
          <NavLink
            to="/profile"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-3 text-gray-300 hover:text-[#D4AF62] pt-3 border-t border-white/10"
          >
            <UserRound size={20} />
            <span className="text-sm uppercase tracking-wider">
              My Account
            </span>
          </NavLink>

          {/* Mobile Login & Signup */}
          <div className="flex items-center gap-3 pt-3 border-t border-white/10">

            <NavLink
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="flex-1 text-center px-4 py-3 text-sm font-medium text-[#D4AF62] border border-[#D4AF62] rounded-full hover:bg-[#D4AF62] hover:text-black transition-all duration-300"
            >
              Login
            </NavLink>

            <NavLink
              to="/signup"
              onClick={() => setIsMenuOpen(false)}
              className="flex-1 text-center px-4 py-3 text-sm font-semibold text-black bg-[#D4AF62] border border-[#D4AF62] rounded-full hover:bg-transparent hover:text-[#D4AF62] transition-all duration-300"
            >
              Sign Up
            </NavLink>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
