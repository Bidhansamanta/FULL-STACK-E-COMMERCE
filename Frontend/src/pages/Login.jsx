import { Mail, Lock, LogIn, ShoppingBag } from "lucide-react";
import { NavLink } from "react-router-dom";

const Login = () => {
  return (
    <section className="min-h-screen bg-[#080808] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#D4AF62]/20 bg-[#111111] p-6 sm:p-9 shadow-2xl shadow-black">
        {/* Logo & Heading */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#D4AF62]/10 text-[#D4AF62]">
            <ShoppingBag size={28} />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Welcome <span className="text-[#D4AF62]">Back</span>
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            Sign in to continue your premium shopping experience.
          </p>
        </div>

        {/* Login Form UI */}
        <form className="space-y-5">
          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#080808] px-4 transition focus-within:border-[#D4AF62]">
              <Mail size={18} className="text-[#D4AF62]" />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#080808] px-4 transition focus-within:border-[#D4AF62]">
              <Lock size={18} className="text-[#D4AF62]" />

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Remember & Forgot Password */}
          <div className="flex items-center justify-between gap-3 text-sm">
            <NavLink
              to="/forget-password"
              className="text-[#D4AF62] hover:text-[#c49b4d]"
            >
              Forgot Password?
            </NavLink>
          </div>

          {/* Login Button */}
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF62] py-3.5 font-semibold text-black transition duration-300 hover:bg-[#c49b4d]"
          >
            <LogIn size={19} />
            Sign In
          </button>
        </form>

        {/* Sign Up Link UI */}
        <p className="mt-7 text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <NavLink to="/signup">
            <span className="cursor-pointer font-semibold text-[#D4AF62]">
              Create Account
            </span>
          </NavLink>
        </p>
      </div>
    </section>
  );
};

export default Login;
