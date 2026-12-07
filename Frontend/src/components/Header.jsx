
import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  Search,
  Heart,
  ShoppingBag,
  UserRound,
  Menu,
  X,
} from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "New Arrivals", path: "/newarrivals" },
    { name: "About", path: "/about" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  const navClass = ({ isActive }) =>
    `text-[13px] font-medium transition-colors duration-200 ${
      isActive ? "text-black" : "text-gray-500 hover:text-black"
    }`;

  return (
    <header className="w-full bg-[#f8f8f8] border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1500px] mx-auto px-4 md:px-8">

        {/* Main Navbar */}
        <div className="h-[75px] flex items-center justify-between">

          {/* Left Side: Hamburger + Logo */}
          <div className="flex items-center gap-3 md:gap-5">

            {/* Hamburger - Only Mobile & Tablet */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-gray-800 hover:text-black transition"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>

            {/* Logo */}
            <NavLink
              to="/"
              onClick={closeMenu}
              className="text-2xl font-bold tracking-tight text-gray-900"
            >
              SHOP<span className="text-green-900">ORA</span>
            </NavLink>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={navClass}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3 md:gap-5">

            {/* Desktop Search */}
            <div className="hidden sm:flex items-center bg-white rounded-full px-4 py-2 w-[150px] md:w-[190px] border border-gray-200 focus-within:border-gray-400 transition">
              <Search size={16} className="text-gray-500 shrink-0" />

              <input
                type="text"
                placeholder="Search..."
                className="w-full ml-2 outline-none bg-transparent text-xs text-gray-700 placeholder:text-gray-400"
              />
            </div>

            {/* Mobile Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="sm:hidden text-gray-700 hover:text-black transition"
              aria-label="Toggle search"
              aria-expanded={isSearchOpen}
            >
              {isSearchOpen ? <X size={21} /> : <Search size={21} />}
            </button>

            {/* Wishlist */}
            <NavLink
              to="/wishlist"
              aria-label="Wishlist"
              className={({ isActive }) =>
                isActive
                  ? "text-black"
                  : "text-gray-700 hover:text-black transition"
              }
            >
              <Heart size={20} strokeWidth={1.8} />
            </NavLink>

            {/* Cart */}
            <NavLink
              to="/cart"
              aria-label="Shopping Cart"
              className="relative text-gray-700 hover:text-black transition"
            >
              <ShoppingBag size={21} strokeWidth={1.8} />

              <span className="absolute -top-2 -right-2 bg-black text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
                0
              </span>
            </NavLink>

            {/* Mobile Profile Icon - After Cart */}
            <NavLink
              to="/login"
              aria-label="Profile"
              className={({ isActive }) =>
                `sm:hidden transition ${
                  isActive
                    ? "text-black"
                    : "text-gray-700 hover:text-black"
                }`
              }
            >
              <UserRound size={21} strokeWidth={1.8} />
            </NavLink>

            {/* Desktop Login */}
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `hidden sm:flex items-center gap-1.5 text-sm font-medium transition ${
                  isActive ? "text-black" : "text-gray-600 hover:text-black"
                }`
              }
            >
              <UserRound size={17} />
              Login
            </NavLink>

            {/* Signup */}
            <NavLink
              to="/signup"
              className={({ isActive }) =>
                `hidden sm:block px-5 py-2.5 rounded-full text-xs font-medium transition ${
                  isActive
                    ? "bg-gray-700 text-white"
                    : "bg-black text-white hover:bg-gray-800"
                }`
              }
            >
              Sign Up
            </NavLink>
          </div>
        </div>

        {/* Mobile Search Input */}
        {isSearchOpen && (
          <div className="sm:hidden pb-4">
            <div className="flex items-center bg-white rounded-full px-4 py-3 border border-gray-200 focus-within:border-gray-400">
              <Search size={17} className="text-gray-500" />

              <input
                type="text"
                autoFocus
                placeholder="Search products..."
                className="w-full ml-2 outline-none bg-transparent text-sm"
              />
            </div>
          </div>
        )}

        {/* Mobile & Tablet Navigation Dropdown */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-5">

            {/* Navigation Links */}
            <nav className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `text-sm font-medium transition ${
                      isActive
                        ? "text-black"
                        : "text-gray-600 hover:text-black"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Mobile Login & Signup */}
            <div className="flex sm:hidden gap-3 mt-6 pt-5 border-t border-gray-200">
              <NavLink
                to="/login"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex-1 text-center border py-2.5 rounded-full text-sm font-medium transition ${
                    isActive
                      ? "bg-gray-100 border-black text-black"
                      : "border-gray-300 text-gray-800 hover:border-black"
                  }`
                }
              >
                Login
              </NavLink>

              <NavLink
                to="/signup"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex-1 text-center py-2.5 rounded-full text-sm font-medium transition ${
                    isActive
                      ? "bg-gray-700 text-white"
                      : "bg-black text-white hover:bg-gray-800"
                  }`
                }
              >
                Sign Up
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
