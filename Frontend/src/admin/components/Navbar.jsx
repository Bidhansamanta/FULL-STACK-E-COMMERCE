import { useContext, useState } from "react";
import { Bell, UserRound, ChevronDown, LogOut, Menu } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { ProfileContext } from "../../context/Profile/ProfileContext";

const LOGOUT_URL = `${import.meta.env.VITE_API_URL}/api/v1/user/logout-user`;

const Navbar = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const { profile, setProfile, loading } = useContext(ProfileContext);

  const navigate = useNavigate();

  // Logout Handler
  const handleLogout = async () => {
    try {
      await axios.get(LOGOUT_URL, {
        withCredentials: true,
      });

      setProfile(null);
      setIsProfileOpen(false);

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout Error:", error.response?.data || error.message);
    }
  };

  // Loading State
  if (loading) {
    return null;
  }

  // Profile Not Found
  if (!profile) {
    return null;
  }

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
            aria-expanded={isProfileOpen}
            aria-label="Toggle profile menu"
          >
            <div className="w-10 h-10 rounded-full bg-[#D4AF62]/20 border border-[#D4AF62]/40 flex items-center justify-center">
              <UserRound size={21} className="text-[#D4AF62]" />
            </div>

            <div className="hidden sm:block text-left">
              <p className="text-white text-sm font-semibold">
                {profile.userName || profile.fullName || "Admin"}
              </p>

              <p className="text-gray-500 text-xs">Admin</p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden sm:block text-gray-500 transition-transform duration-300 ${
                isProfileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {isProfileOpen && (
            <div className="absolute right-0 top-14 w-52 bg-[#171717] border border-white/10 rounded-xl shadow-xl p-2 z-50">
              {/* Profile Info */}
              <div className="px-3 py-3 border-b border-white/10 mb-2">
                <p className="text-white text-sm font-semibold truncate">
                  {profile.userName || profile.fullName || "Admin"}
                </p>

                <p className="text-gray-500 text-xs truncate mt-1">
                  {profile.email}
                </p>
              </div>

              {/* My Profile */}
              <NavLink
                to="profile"
                onClick={() => setIsProfileOpen(false)}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-[#D4AF62] rounded-md transition"
              >
                <UserRound size={17} />
                My Profile
              </NavLink>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-md transition"
              >
                <LogOut size={19} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
