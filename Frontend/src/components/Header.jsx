import { useContext, useState } from "react";
import { Search, Heart, ShoppingBag, UserRound, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const product = useContext(ProductContext);

  // Make sure product is an array
  const products = Array.isArray(product) ? product : [];

  // Search functionality
  const searchFilter = products.filter((item) => {
    const searchValue = search.toLowerCase().trim();

    return (
      item.title?.toLowerCase().includes(searchValue) ||
      item.category?.toLowerCase().includes(searchValue) ||
      item.description?.toLowerCase().includes(searchValue)
    );
  });

  const navLinkStyle = ({ isActive }) =>
    isActive ? "text-red-800" : "text-gray-800";

  // Search Results Component
  const SearchResults = () => {
    if (!search.trim()) return null;

    return (
      <div className="absolute top-12 left-0 w-full min-w-[280px] bg-white rounded-xl shadow-xl border border-gray-200 z-[100] max-h-80 overflow-y-auto">
        {searchFilter.length > 0 ? (
          searchFilter.map((item) => (
            <NavLink
              key={item._id}
              to={`/shop/${item._id}`}
              onClick={() => {
                setSearch("");
                setSearchOpen(false);
              }}
              className="flex items-center gap-3 p-3 hover:bg-gray-100 transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-12 h-12 object-cover rounded-lg"
              />

              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-800 line-clamp-1">
                  {item.title}
                </p>
                <p className="text-xs text-gray-500">{item.category}</p>
              </div>
            </NavLink>
          ))
        ) : (
          <p className="p-4 text-sm text-gray-500 text-center">
            No products found!
          </p>
        )}
      </div>
    );
  };

  return (
    <nav className="w-full bg-[#8080b9] border-b border-gray-200 z-50 sticky top-0">
      {/* Main Navbar */}
      <div className="max-w-[1400px] mx-auto min-h-[65px] px-4 md:px-8 flex items-center justify-between gap-4">
        {/* Mobile Menu + Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-800"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <NavLink to="/">
            <h1 className="text-xl sm:text-2xl font-extrabold">
              SHOP<span className="text-red-600">ORA</span>
            </h1>
          </NavLink>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium">
          <NavLink to="/" className={navLinkStyle}>
            Home
          </NavLink>

          <NavLink to="/shop" className={navLinkStyle}>
            Shop
          </NavLink>

          <NavLink to="/new-arrivals" className={navLinkStyle}>
            New Arrivals
          </NavLink>

          <NavLink to="/categories" className={navLinkStyle}>
            Categories
          </NavLink>

          <NavLink to="/add-product" className={navLinkStyle}>
            Add Product
          </NavLink>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Mobile Search Icon */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="sm:hidden text-gray-800"
          >
            {searchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          {/* Desktop Search */}
          <div className="relative hidden sm:flex items-center bg-white rounded-full px-3 h-9 w-32 md:w-44 border border-gray-200">
            <Search size={15} className="text-gray-500 shrink-0" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full bg-transparent outline-none ml-2 text-xs"
            />

            <SearchResults />
          </div>

          {/* Wishlist */}
          <NavLink to="/wishlist">
            <button className="hidden sm:block text-gray-800 hover:text-red-600 transition">
              <Heart size={20} strokeWidth={1.8} />
            </button>
          </NavLink>

          {/* Cart */}
          <NavLink to="/cart">
            <button className="relative text-gray-800 hover:text-red-600">
              <ShoppingBag size={20} strokeWidth={1.8} />
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </NavLink>

          {/* Profile */}
          <NavLink to="/profile">
            <button className="text-gray-800 hover:text-red-600 transition">
              <UserRound size={20} strokeWidth={1.8} />
            </button>
          </NavLink>

          {/* Login & Signup */}
          <div className="hidden sm:flex items-center gap-2">
            <NavLink
              to="/login"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-800 rounded-full transition"
            >
              Login
            </NavLink>

            <NavLink
              to="/signup"
              className="px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-full transition whitespace-nowrap"
            >
              Sign Up
            </NavLink>
          </div>
        </div>
      </div>

      {/* Mobile Search */}
      {searchOpen && (
        <div className="sm:hidden px-4 pb-3">
          <div className="relative flex items-center bg-white rounded-full px-4 h-10 border border-gray-200">
            <Search size={16} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
              className="w-full bg-transparent outline-none ml-2 text-sm"
            />

            <SearchResults />
          </div>
        </div>
      )}

      {/* Mobile Menu Sidebar */}
      {menuOpen && (
        <>
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/40 md:hidden"
          />

          <div className="fixed top-0 left-0 h-screen w-[280px] max-w-[85vw] bg-white shadow-2xl z-[60] md:hidden overflow-y-auto">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between px-5 py-5 border-b">
              <h2 className="text-lg font-semibold tracking-wide">SHOPORA</h2>

              <button onClick={() => setMenuOpen(false)}>
                <X size={22} />
              </button>
            </div>

            {/* Sidebar Links */}
            <div className="flex flex-col px-5 py-6 gap-5 text-sm font-medium text-gray-700">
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

              <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
                Contact Us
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
                Shopping Cart
              </NavLink>

              <NavLink
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3"
              >
                <UserRound size={18} />
                My Account
              </NavLink>

              {/* Login & Signup */}
              <div className="flex flex-col gap-3 pt-4 border-t">
                <NavLink
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="w-full text-center border border-gray-300 rounded-full py-3 hover:bg-gray-100 transition"
                >
                  Login
                </NavLink>

                <NavLink
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="w-full text-center bg-green-600 text-white rounded-full py-3 hover:bg-green-700 transition"
                >
                  Sign Up
                </NavLink>
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Header;
