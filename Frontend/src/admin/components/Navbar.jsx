import { useState } from "react";
import {
  Search,
  Bell,
  UserRound,
  ChevronDown,
  Settings,
  Menu,
} from "lucide-react";

const Navbar = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 left-64 right-0 z-30 h-20 bg-[#0D0D0D] border-b border-white/10 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="lg:hidden text-gray-400 hover:text-[#D4AF62]"
        >
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-white text-lg sm:text-xl font-semibold">
            Admin Dashboard
          </h2>

          <p className="hidden sm:block text-gray-500 text-xs mt-1">
            Welcome back! Manage your store.
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-[#171717] border border-white/10 rounded-lg px-3 py-2 w-52 lg:w-64 focus-within:border-[#D4AF62]/50 transition">
          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search here..."
            className="w-full bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          className="relative w-10 h-10 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D4AF62] hover:bg-white/5 transition"
        >
          <Bell size={21} />

          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#D4AF62] border border-[#0D0D0D]" />
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 sm:gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-[#D4AF62]/20 border border-[#D4AF62]/40 flex items-center justify-center">
              <UserRound size={21} className="text-[#D4AF62]" />
            </div>

            <div className="hidden sm:block text-left">
              <p className="text-white text-sm font-semibold">Admin</p>
              <p className="text-gray-500 text-xs">Administrator</p>
            </div>

            <ChevronDown size={16} className="hidden sm:block text-gray-500" />
          </button>

          {/* Dropdown Menu */}
          {isProfileOpen && (
            <div className="absolute right-0 top-14 w-48 bg-[#171717] border border-white/10 rounded-lg shadow-xl p-2 z-50">
              <button
                type="button"
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-[#D4AF62] rounded-md transition"
              >
                <UserRound size={17} />
                My Profile
              </button>

              <button
                type="button"
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-[#D4AF62] rounded-md transition"
              >
                <Settings size={17} />
                Settings
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
