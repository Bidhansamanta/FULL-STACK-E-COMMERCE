import {
  Mail,
  ArrowRight,
  ShoppingBag,
  LockKeyhole,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const ForgetPassword = () => {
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
                Don't worry,
                <span className="text-indigo-400"> we've got you.</span>
              </h1>

              <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-md">
                Forgetting a password happens. Follow a few simple
                steps to regain access to your account and continue
                enjoying your shopping experience.
              </p>

              <div className="mt-10 bg-white/5 border border-white/10 rounded-2xl p-6 max-w-md">
                <ShieldCheck className="text-indigo-400 mb-4" size={32} />

                <h3 className="font-semibold text-lg">
                  Your Account Security Matters
                </h3>

                <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                  We use a secure password recovery process to help
                  protect your personal information.
                </p>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-sm text-gray-500">
            © 2026 ShopEase. All rights reserved.
          </p>
        </div>

        {/* Right Side - Forgot Password Form */}
        <div className="p-6 sm:p-10 lg:p-12 xl:p-16 flex items-center">

          <div className="w-full max-w-md mx-auto">

            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center gap-2 mb-12 text-xl font-bold text-gray-900">
              <div className="bg-indigo-600 text-white p-2 rounded-xl">
                <ShoppingBag size={21} />
              </div>
              Shopora
            </div>
            {/* Heading */}
            <div className="mb-8">
              <span className="text-indigo-600 font-semibold text-sm">
                ACCOUNT RECOVERY
              </span>

              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
                Forgot Password?
              </h2>

              <p className="text-gray-500 mt-4 leading-relaxed">
                No worries! Enter the email address associated
                with your account. We'll help you reset your password.
              </p>
            </div>

            {/* Email Form */}
            <form className="space-y-6">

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
                    placeholder="Enter your registered email"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 rounded-xl transition duration-300 shadow-lg shadow-indigo-600/20"
              >
                Send Reset Link
                <ArrowRight size={19} />
              </button>

            </form>

            {/* Back to Login */}
            <div className="mt-8">
              <NavLink
                to="/login"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-600 hover:text-indigo-600 transition"
              >
                <ArrowLeft size={17} />
                Back to Login
              </NavLink>
            </div>

            {/* Bottom Note */}
            <div className="mt-10 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500 text-center leading-relaxed">
                Remember your password?{" "}
                <NavLink
                  to="/login"
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  Sign in to your account
                </NavLink>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
