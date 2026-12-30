import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  Package,
  Heart,
  ShoppingBag,
  LogOut,
  ShieldCheck,
  ChevronRight,
  ArrowLeft,
  Settings,
  Sparkles,
  ShoppingCart,
} from "lucide-react";

import { ProfileContext } from "../context/Profile/ProfileContext";
import axios from "axios";

const Profile = () => {
  const { profile, setProfile, loading, error } = useContext(ProfileContext);
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#D4AF62] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center text-red-400">
        {error}
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-[#080808] flex flex-col gap-5 items-center justify-center text-white">
        <UserRound size={48} className="text-[#D4AF62]" />
        <p>Please login to view your profile.</p>
        <NavLink
          to="/login"
          className="px-6 py-3 rounded-full bg-[#D4AF62] text-black font-semibold hover:bg-[#b99143] transition"
        >
          Login Now
        </NavLink>
      </div>
    );
  }

  const userName = profile.userName || profile.fullName || "Customer";
  const initial = userName.charAt(0).toUpperCase();

 const Logout_URL = `${import.meta.env.VITE_API_URL}/api/v1/user/logout-user`;

  const onClickHandler = async () => {
    try {
      await axios.get(Logout_URL, {
        withCredentials: true,
      });

      setProfile(null);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout Error:", error.response?.data || error.message);
    }
  };

  const menuItems = [
    { name: "My Profile", icon: UserRound, active: true },
    { name: "My Orders", icon: Package, path: "/my-order" },
    { name: "Wishlist", icon: Heart, path: "/wishlist" },
    { name: "My Cart", icon: ShoppingBag, path: "/cart" },
  ];

  const quickLinks = [
    {
      title: "My Orders",
      desc: "Track your purchases",
      icon: Package,
      path: "/my-order",
    },
    {
      title: "Wishlist",
      desc: "Your saved products",
      icon: Heart,
      path: "/wishlist",
    },
    {
      title: "Shopping Cart",
      desc: "Continue shopping",
      icon: ShoppingCart,
      path: "/cart",
    },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Top Navigation */}
        <div className="flex items-center justify-between mb-8">
          <NavLink
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D4AF62]/40 text-[#D4AF62] text-sm font-medium hover:bg-[#D4AF62] hover:text-black transition duration-300 group"
          >
            <ArrowLeft
              size={17}
              className="group-hover:-translate-x-1 transition"
            />
            Back Home
          </NavLink>

          <div className="flex items-center gap-2 text-[#D4AF62]">
            <Sparkles size={17} />
            <span className="text-xs tracking-[2px] uppercase hidden sm:block">
              ShopORA
            </span>
          </div>
        </div>

        {/* Page Heading */}
        <div className="mb-9">
          <div className="flex items-center gap-2 text-[#D4AF62] text-xs font-semibold tracking-[4px] uppercase mb-3">
            <UserRound size={15} />
            My Account
          </div>

          <h1 className="text-3xl md:text-4xl font-semibold">
            Welcome Back, <span className="text-[#D4AF62]">{userName}</span>
          </h1>

          <p className="text-gray-500 mt-2 text-sm">
            Manage your account, orders and personal information.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="bg-[#111111] border border-white/10 rounded-2xl overflow-hidden shadow-xl shadow-black/20">
              {/* User Card */}
              <div className="p-6 border-b border-white/10 text-center">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#D4AF62] to-[#8C6B2D] p-[2px] shadow-lg shadow-[#D4AF62]/10">
                  <div className="w-full h-full rounded-full bg-[#171717] flex items-center justify-center text-4xl font-semibold text-[#D4AF62]">
                    {initial}
                  </div>
                </div>

                <h2 className="text-lg font-semibold mt-4">{userName}</h2>

                <p className="text-gray-500 text-xs mt-1 break-all">
                  {profile.email}
                </p>

                <div className="flex justify-center mt-4">
                  <span className="flex items-center gap-1.5 text-[#D4AF62] text-xs bg-[#D4AF62]/10 border border-[#D4AF62]/20 px-3 py-1.5 rounded-full">
                    <ShieldCheck size={14} />
                    Verified Account
                  </span>
                </div>
              </div>

              {/* Navigation */}
              <nav className="p-3">
                <p className="text-gray-600 text-[10px] font-semibold tracking-[2px] uppercase px-4 py-3 flex items-center gap-2">
                  <Settings size={13} />
                  Account Menu
                </p>

                {menuItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => item.path && navigate(item.path)}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl mb-1 transition duration-300 group ${
                      item.active
                        ? "bg-[#D4AF62]/10 text-[#D4AF62] border border-[#D4AF62]/10"
                        : "text-gray-400 hover:bg-white/5 hover:text-[#D4AF62]"
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm">
                      <item.icon
                        size={18}
                        className="group-hover:scale-110 transition"
                      />
                      {item.name}
                    </span>

                    <ChevronRight
                      size={15}
                      className="group-hover:translate-x-1 transition"
                    />
                  </button>
                ))}
              </nav>

              {/* Logout */}
              <div className="p-4 border-t border-white/10">
                <button
                  onClick={onClickHandler}
                  className="w-full flex items-center gap-3 text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20 rounded-xl px-4 py-3 transition duration-300 text-sm"
                >
                  <LogOut size={18} />
                  Sign Out
                </button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-9 space-y-6">
            {/* Account Banner */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#292216] via-[#17130D] to-[#111111] border border-[#D4AF62]/20 p-7 sm:p-9">
              <div className="relative z-10 max-w-xl">
                <div className="flex items-center gap-2 text-[#D4AF62] text-xs tracking-[3px] uppercase mb-3">
                  <Sparkles size={15} />
                  ShopORA Membership
                </div>

                <h2 className="text-2xl sm:text-3xl font-semibold">
                  Your Account, Your Style.
                </h2>

                <p className="text-gray-400 text-sm mt-3 leading-6">
                  Explore your orders, manage your personal details and enjoy a
                  seamless shopping experience.
                </p>

                <NavLink
                  to="/shop"
                  className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full bg-[#D4AF62] text-black text-sm font-semibold hover:bg-[#b99143] transition"
                >
                  Explore Collection
                  <ChevronRight size={16} />
                </NavLink>
              </div>

              <div className="absolute -right-10 -bottom-20 w-64 h-64 border border-[#D4AF62]/10 rounded-full" />
              <div className="absolute -right-2 -bottom-12 w-48 h-48 border border-[#D4AF62]/10 rounded-full" />
              <div className="absolute right-10 top-8 text-[#D4AF62]/10">
                <ShoppingBag size={100} strokeWidth={1} />
              </div>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {quickLinks.map((item) => (
                <button
                  key={item.title}
                  onClick={() => navigate(item.path)}
                  className="text-left bg-[#111111] border border-white/10 rounded-xl p-5 hover:border-[#D4AF62]/50 hover:-translate-y-1 transition duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF62]/10 flex items-center justify-center text-[#D4AF62] mb-5 group-hover:bg-[#D4AF62] group-hover:text-black transition duration-300">
                    <item.icon size={22} />
                  </div>

                  <h3 className="font-medium group-hover:text-[#D4AF62] transition">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-xs mt-1">{item.desc}</p>

                  <div className="flex justify-end mt-3 text-gray-600 group-hover:text-[#D4AF62] transition">
                    <ChevronRight size={17} />
                  </div>
                </button>
              ))}
            </div>

            {/* Personal Information */}
            <section className="bg-[#111111] border border-white/10 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-8">
                <div>
                  <div className="flex items-center gap-2">
                    <UserRound size={20} className="text-[#D4AF62]" />
                    <h2 className="text-xl font-semibold">
                      Personal Information
                    </h2>
                  </div>

                  <p className="text-gray-500 text-xs mt-2">
                    Your personal account details
                  </p>
                </div>

                <div className="w-10 h-10 rounded-full bg-[#D4AF62]/10 flex items-center justify-center text-[#D4AF62]">
                  <ShieldCheck size={20} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-white/5 flex items-center justify-center text-[#D4AF62]">
                    <UserRound size={18} />
                  </div>

                  <div>
                    <p className="text-gray-500 text-xs mb-2">Full Name</p>
                    <p className="text-sm font-medium">{userName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-white/5 flex items-center justify-center text-[#D4AF62]">
                    <Mail size={18} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-gray-500 text-xs mb-2">Email Address</p>
                    <p className="text-sm font-medium break-all">
                      {profile.email || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Profile;
