import {
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const SignUp = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        {/* Left Side - Branding */}
        <div className="hidden lg:flex flex-col justify-between bg-gray-900 text-white p-12 relative overflow-hidden">

          <div className="absolute -top-20 -right-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-2xl font-bold">
              <div className="bg-indigo-600 p-2 rounded-xl">
                <ShoppingBag size={24} />
              </div>
              Shopora
            </div>

            <div className="mt-24">
              <h1 className="text-4xl xl:text-5xl font-bold leading-tight">
                Discover your
                <span className="text-indigo-400"> perfect style.</span>
              </h1>

              <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-md">
                Join our community and explore a world of amazing products,
                exclusive deals, and effortless shopping.
              </p>

              <div className="mt-10 space-y-5">
                {[
                  "Exclusive member-only offers",
                  "Track all your orders easily",
                  "Save your favorite products",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="text-indigo-400" size={21} />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="relative z-10 text-sm text-gray-500">
            © 2026 ShopEase. All rights reserved.
          </p>
        </div>

        {/* Right Side - Signup Form UI */}
        <div className="p-6 sm:p-10 lg:p-12 xl:p-16">

          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10 text-xl font-bold text-gray-900">
            <div className="bg-indigo-600 text-white p-2 rounded-xl">
              <ShoppingBag size={21} />
            </div>
            Shopora
          </div>

          <div className="max-w-md mx-auto">

            <div className="mb-8">
              <span className="text-indigo-600 font-semibold text-sm">
                GET STARTED
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
                Create Account
              </h2>

              <p className="text-gray-500 mt-3">
                Create your account and start shopping with us.
              </p>
            </div>

            <form className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="password"
                    placeholder="Create a password"
                    className="w-full pl-12 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
                  />
                  <Eye
                    size={19}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
                  />
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  Password must be at least 8 characters.
                </p>
              </div>

              {/* Signup Button */}
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl transition duration-300 shadow-lg shadow-indigo-600/20"
              >
                Create Account
                <ArrowRight size={19} />
              </button>

            </form>

            {/* Login Link */}
            <p className="text-center text-sm text-gray-500 mt-8">
              Already have an account?{" "}
              <NavLink
                to="/login"
                className="text-indigo-600 font-bold hover:text-indigo-700"
              >
                Sign in
              </NavLink>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;