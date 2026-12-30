import { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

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
  LogOut,
} from "lucide-react";

import { ProductContext } from "../context/Product/ProductContext";
import { CartContext } from "../context/Cart/CartContext";
import { WishlistContext } from "../context/Wishlist/WishlistContext";
import { ProfileContext } from "../context/Profile/ProfileContext";

import Login from "../pages/Login";
import SignUp from "../pages/SignUp";

const LOGOUT_URL = `${import.meta.env.VITE_API_URL}/api/v1/user/logout-user`;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Authentication Popup States
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const { product } = useContext(ProductContext);
  const { cartItems = [] } = useContext(CartContext);
  const { wishlistItems } = useContext(WishlistContext);

  // Profile Context
  const { profile, loading, setProfile } = useContext(ProfileContext);

  const isLoggedIn = Boolean(profile);

  const products = Array.isArray(product) ? product : [];

  const navigate = useNavigate();

  // Cart Count
  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  // Wishlist Count
  const totalWishListItems = wishlistItems.length;

  // Search Products
  const filterProduct = products.filter((item) => {
    return (
      item.title?.toLowerCase().includes(title.toLowerCase()) ||
      item.description?.toLowerCase().includes(description.toLowerCase()) ||
      item.category?.toLowerCase().includes(category.toLowerCase())
    );
  });

  // Search Handler
  const handleSearchChange = (e) => {
    const value = e.target.value;

    setTitle(value);
    setDescription(value);
    setCategory(value);
  };

  // Product Click
  const handleProductClick = (item) => {
    setTitle("");
    setDescription("");
    setCategory("");
    setIsSearchOpen(false);
    navigate(`/productdetails/${item._id}`);
  };

  // Logout Handler
  const handleLogout = async () => {
    try {
      await axios.get(LOGOUT_URL, {
        withCredentials: true,
      });

      setProfile(null);
      setIsProfileOpen(false);
      setIsMenuOpen(false);

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout Error:", error.response?.data || error.message);
    }
  };

  // Navigation Links
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  // Active Navigation Style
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
    <>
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

            {/* Desktop Authentication */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-3">
              {!loading &&
                (isLoggedIn ? (
                  /* Desktop Profile Dropdown */
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileOpen(!isProfileOpen);
                        setIsMenuOpen(false);
                      }}
                      className={`flex items-center gap-2 rounded-full border px-3 py-2 transition duration-300 ${
                        isProfileOpen
                          ? "border-[#D4AF62] bg-[#D4AF62]/10 text-[#D4AF62]"
                          : "border-white/10 text-white hover:border-[#D4AF62]/50 hover:text-[#D4AF62]"
                      }`}
                      aria-label="Profile menu"
                      aria-expanded={isProfileOpen}
                    >
                      <UserRound size={21} />

                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-300 ${
                          isProfileOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {isProfileOpen && (
                      <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-xl border border-[#D4AF62]/20 bg-[#111111] shadow-2xl shadow-black/50 z-[100]">
                        {/* User Info */}
                        <div className="border-b border-white/10 px-4 py-4">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF62]">
                            Welcome Back
                          </p>

                          <p className="mt-1 truncate text-sm font-semibold text-white">
                            {profile.userName || profile.fullName || "Customer"}
                          </p>
                        </div>

                        {/* My Profile */}
                        <NavLink
                          to="/profile"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 transition hover:bg-[#D4AF62]/10 hover:text-[#D4AF62]"
                        >
                          <UserRound size={17} />
                          My Profile
                        </NavLink>

                        {/* My Orders */}
                        <NavLink
                          to="/my-order"
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 transition hover:bg-[#D4AF62]/10 hover:text-[#D4AF62]"
                        >
                          <Package size={17} />
                          My Orders
                        </NavLink>

                        {/* Logout */}
                        <div className="border-t border-white/10 p-2">
                          <button
                            type="button"
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
                          >
                            <LogOut size={17} />
                            Logout
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setIsLoginOpen(true)}
                      className="px-3 xl:px-4 py-2 text-sm font-medium text-[#D4AF62] border border-[#D4AF62] rounded-full hover:bg-[#D4AF62] hover:text-black transition-all duration-300"
                    >
                      Login
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsSignUpOpen(true)}
                      className="px-4 xl:px-5 py-2 text-sm font-semibold text-black bg-[#D4AF62] border border-[#D4AF62] rounded-full hover:bg-transparent hover:text-[#D4AF62] transition-all duration-300"
                    >
                      Sign Up
                    </button>
                  </>
                ))}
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

            {/* Mobile Authentication */}
            <div className="flex items-center gap-3 pt-3 border-t border-white/10">
              {!loading &&
                (isLoggedIn ? (
                  <div className="flex w-full items-center justify-between gap-3">
                    <NavLink
                      to="/profile"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-2 text-sm text-white hover:text-[#D4AF62] transition"
                    >
                      <UserRound size={21} />
                      My Profile
                    </NavLink>

                    <NavLink
                      to="/my-order"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-2 text-sm text-gray-300 hover:text-[#D4AF62] transition"
                    >
                      <Package size={18} />
                      My Orders
                    </NavLink>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setIsLoginOpen(true);
                        setIsMenuOpen(false);
                      }}
                      className="flex-1 text-center px-4 py-3 text-sm font-medium text-[#D4AF62] border border-[#D4AF62] rounded-full hover:bg-[#D4AF62] hover:text-black transition-all duration-300"
                    >
                      Login
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsSignUpOpen(true);
                        setIsMenuOpen(false);
                      }}
                      className="flex-1 text-center px-4 py-3 text-sm font-semibold text-black bg-[#D4AF62] border border-[#D4AF62] rounded-full hover:bg-transparent hover:text-[#D4AF62] transition-all duration-300"
                    >
                      Sign Up
                    </button>
                  </>
                ))}
            </div>
          </div>
        </div>
      </header>

      {/* Login Popup */}
      {isLoginOpen && (
        <Login isOpen={true} onClose={() => setIsLoginOpen(false)} />
      )}

      {/* SignUp Popup */}
      {isSignUpOpen && (
        <SignUp isOpen={true} onClose={() => setIsSignUpOpen(false)} />
      )}
    </>
  );
};

export default Header;
