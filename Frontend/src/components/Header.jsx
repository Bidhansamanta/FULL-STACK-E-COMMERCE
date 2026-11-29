import { useState } from "react";
import { Search, Heart, ShoppingBag, UserRound, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <nav className="w-full bg-[#f5f5f6] border-b border-gray-200 z-50 sticky top-0">
      {/* Main Navbar */}
      <div className="max-w-[1400px] mx-auto h-[65px] px-4 md:px-8 flex items-center justify-between ">
        {/* Mobile Menu + Logo */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-800"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <NavLink to="/">
            <h1 className="text-2xl font-extrabold font-">
              SHOP<span className="text-green-600">ORA</span>
            </h1>
          </NavLink>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-md font-medium text-gray-700">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-green-500" : "text-black"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/shop"
            className={({ isActive }) =>
              isActive ? "text-green-500" : "text-black"
            }
          >
            Shop
          </NavLink>

          <NavLink
            to="/new-arrivals"
            className={({ isActive }) =>
              isActive ? "text-green-500" : "text-black"
            }
          >
            New Arrivals
          </NavLink>

          <NavLink
            to="/categories"
            className={({ isActive }) =>
              isActive ? "text-green-500" : "text-black"
            }
          >
            Categories
          </NavLink>
          <NavLink
            to="/add-product"
            className={({ isActive }) =>
              isActive ? "text-green-500" : "text-black"
            }
          >
            Add Product
          </NavLink>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Mobile Search Icon */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="sm:hidden text-gray-800"
          >
            {searchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          {/* Desktop Search */}
          <div className="hidden sm:flex items-center bg-white rounded-full px-4 h-9 w-40 md:w-[160px] border border-gray-200">
            <Search size={15} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-transparent outline-none ml-2 text-xs"
            />
          </div>

          {/* Wishlist */}
          <NavLink to="/wishlist">
            <button className="hidden sm:block text-gray-800 hover:text-gray-500 transition">
              <Heart size={20} strokeWidth={1.8} />
            </button>
          </NavLink>

          {/* Cart */}
          <NavLink to="/cart">
            <button className="relative text-gray-800">
              <ShoppingBag size={20} strokeWidth={1.8} />

              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </NavLink>

          {/* Account - visible on mobile and desktop */}
          <NavLink to="/profile">
            <button className="text-gray-800 hover:text-gray-500 transition">
              <UserRound size={20} strokeWidth={1.8} />
            </button>
          </NavLink>
        </div>
      </div>

      {/* Mobile Search */}
      {searchOpen && (
        <div className="sm:hidden px-4 pb-3">
          <div className="flex items-center bg-white rounded-full px-4 h-10 border border-gray-200">
            <Search size={16} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search products..."
              autoFocus
              className="w-full bg-transparent outline-none ml-2 text-sm"
            />
          </div>
        </div>
      )}

      {/* Mobile Menu Sidebar */}
      {menuOpen && (
        <>
          {/* Overlay */}
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/40 md:hidden"
          />

          {/* Sidebar */}
          <div className="fixed top-0 left-0 h-screen w-[280px] bg-white shadow-2xl z-[60] md:hidden">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between px-5 py-5 border-b">
              <h2 className="text-lg font-semibold tracking-wide">SHOPORA</h2>

              <button onClick={() => setMenuOpen(false)}>
                <X size={22} />
              </button>
            </div>

            {/* Sidebar Links */}
            <div className="flex flex-col px-5 py-6 gap-6 text-sm font-medium text-gray-700">
              <NavLink to="/" onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>

              <NavLink to="/shop" onClick={() => setMenuOpen(false)}>
                Shop
              </NavLink>

              <NavLink to="/new-arrivals" onClick={() => setMenuOpen(false)}>
                New Arrivals
              </NavLink>

              <NavLink to="/categories" onClick={() => setMenuOpen(false)}>
                Categories
              </NavLink>
              <NavLink to="/add-product" onClick={() => setMenuOpen(false)}>
                Add Product
              </NavLink>

              <hr />

              <NavLink
                to="/wishlist"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3"
              >
                <Heart size={18} />
                Wishlist
              </NavLink>

              <NavLink
                to="/cart"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3"
              >
                <ShoppingBag size={18} />
                Add To Card
              </NavLink>

              <NavLink
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3"
              >
                <UserRound size={18} />
                My Account
              </NavLink>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Header;
