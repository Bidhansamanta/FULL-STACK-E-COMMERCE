import { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  Menu,
  X,
  Search,
  Heart,
  ShoppingCart,
  UserRound,
  ShoppingBag,
  Package,
  ChevronDown,
} from "lucide-react";

import { ProductContext } from "../context/Product/ProductContext";
import { CartContext } from "../context/Cart/CartContext";
import { WishlistContext } from "../context/Wishlist/WishlistContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const { product  } = useContext(ProductContext);

  const products = Array.isArray(product) ? product : [];


  const { cartItems = [] } = useContext(CartContext);
  const { wishlistItems } = useContext(WishlistContext);

  const navigate = useNavigate();

  // Add To Cart Count
  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  // Add To Wishlist Count
  const totalWishListItems = wishlistItems.length;

  // Search Products
  const filterProduct = products.filter((item) => {
    return (
      item.title?.toLowerCase().includes(title.toLowerCase()) ||
      item.description?.toLowerCase().includes(description.toLowerCase()) ||
      item.category?.toLowerCase().includes(category.toLowerCase())
    );
  });

  const handleSearchChange = (e) => {
    const value = e.target.value;

    setTitle(value);
    setDescription(value);
    setCategory(value);
  };

  const handleProductClick = (item) => {
    setTitle("");
    setIsSearchOpen(false);
    navigate(`/productdetails/${item._id}`);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const activeStyle = ({ isActive }) =>
    `relative py-2 transition-all duration-300 ${
      isActive
        ? "text-[#D4AF62] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:bg-[#D4AF62]"
        : "text-gray-300 hover:text-[#D4AF62]"
    }`;

  // Search Results
  const SearchResults = () => {
    if (!title.trim()) return null;

    return (
      <div className="absolute top-full left-0 mt-2 w-full max-h-80 overflow-y-auto bg-[#111111] border border-[#D4AF62]/20 rounded-xl shadow-2xl z-[100]">
        {filterProduct.length > 0 ? (
          filterProduct.map((item) => (
            <div
              key={item._id}
              onClick={() => handleProductClick(item)}
              className="flex items-center gap-3 p-3 cursor-pointer hover:bg-white/5 border-b border-white/5 last:border-none"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-12 h-12 object-cover rounded-md"
              />

              <div className="min-w-0">
                <h3 className="text-sm text-white truncate">{item.title}</h3>

                <p className="text-sm text-[#D4AF62]">₹{item.price}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="p-4 text-sm text-gray-400 text-center">
            No products found
          </p>
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#080808] border-b border-[#D4AF62]/20 shadow-lg">
      {/* Main Navbar */}
      <nav className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-5">
        {/* Logo & Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button
            onClick={() => {
              setIsMenuOpen(!isMenuOpen);
              setIsSearchOpen(false);
              setIsProfileOpen(false);
            }}
            className="lg:hidden text-white hover:text-[#D4AF62] transition"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <NavLink
            to="/"
            className="flex items-center gap-1.5 sm:gap-2 shrink-0"
            onClick={() => {
              setIsMenuOpen(false);
              setIsSearchOpen(false);
              setIsProfileOpen(false);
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
            <NavLink key={link.name} to={link.path} className={activeStyle}>
              <span className="text-xs xl:text-sm font-medium uppercase tracking-wide">
                {link.name}
              </span>
            </NavLink>
          ))}
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-3 xl:gap-5 shrink-0">
          {/* Desktop Search */}
          <div className="relative hidden md:flex items-center gap-2 bg-[#1B1B1B] border border-white/10 rounded-full px-3 lg:px-4 py-2.5 w-40 lg:w-48 xl:w-64 focus-within:border-[#D4AF62] transition">
            <Search size={19} className="text-gray-400 shrink-0" />

            <input
              type="text"
              placeholder="Search products..."
              value={title}
              onChange={handleSearchChange}
              className="w-full min-w-0 bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
            />

            <SearchResults />
          </div>

          {/* Mobile Search Icon */}
          <button
            onClick={() => {
              setIsSearchOpen(!isSearchOpen);
              setIsMenuOpen(false);
              setIsProfileOpen(false);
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
              {totalWishListItems}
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
              {totalCartItems}
            </span>
          </NavLink>

          {/* Profile Dropdown */}
          <div className="relative hidden lg:block">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-1 text-white hover:text-[#D4AF62] transition shrink-0"
              aria-label="Profile menu"
              aria-expanded={isProfileOpen}
            >
              <UserRound
                size={21}
                strokeWidth={1.7}
                className="sm:w-6 sm:h-6"
              />

              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${
                  isProfileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 top-full mt-3 w-48 bg-[#111111] border border-[#D4AF62]/20 rounded-xl shadow-2xl overflow-hidden z-[100]">
                <div className="px-4 py-3 border-b border-white/10">
                  <p className="text-xs text-gray-500 uppercase tracking-wider">
                    My Account
                  </p>
                  <p className="text-sm text-white font-semibold mt-1">
                    Welcome Back
                  </p>
                </div>

                <NavLink
                  to="/profile"
                  onClick={() => setIsProfileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 text-sm transition ${
                      isActive
                        ? "text-[#D4AF62] bg-[#D4AF62]/10"
                        : "text-gray-300 hover:bg-[#D4AF62]/10 hover:text-[#D4AF62]"
                    }`
                  }
                >
                  <UserRound size={17} />
                  My Profile
                </NavLink>

                <div className="h-px bg-white/10" />

                <NavLink
                  to="/my-order"
                  onClick={() => setIsProfileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 text-sm transition ${
                      isActive
                        ? "text-[#D4AF62] bg-[#D4AF62]/10"
                        : "text-gray-300 hover:bg-[#D4AF62]/10 hover:text-[#D4AF62]"
                    }`
                  }
                >
                  <Package size={17} />
                  My Orders
                </NavLink>
              </div>
            )}
          </div>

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
        className={`md:hidden absolute top-full left-0 w-full px-4 bg-[#080808] overflow-visible transition-all duration-300 ease-in-out ${
          isSearchOpen
            ? "max-h-24 py-4 opacity-100 border-b border-[#D4AF62]/20"
            : "max-h-0 py-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="relative flex items-center gap-3 bg-[#1B1B1B] border border-white/10 rounded-lg px-4 py-3 focus-within:border-[#D4AF62] transition">
          <Search size={19} className="text-gray-400 shrink-0" />

          <input
            type="text"
            placeholder="Search products..."
            value={title}
            onChange={handleSearchChange}
            className="w-full bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
          />

          <SearchResults />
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
            <span className="text-sm uppercase tracking-wider">My Account</span>
          </NavLink>

          {/* Mobile My Orders */}
          <NavLink
            to="/my-order"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 transition ${
                isActive
                  ? "text-[#D4AF62]"
                  : "text-gray-300 hover:text-[#D4AF62]"
              }`
            }
          >
            <Package size={20} />
            <span className="text-sm uppercase tracking-wider">My Orders</span>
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
