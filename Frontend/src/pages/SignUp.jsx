import { UserRound, Mail, Lock, UserPlus } from "lucide-react";
import { NavLink } from "react-router-dom";

const SignUp = () => {
  return (
    <section className="min-h-screen bg-[#080808] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#D4AF62]/20 bg-[#111111] p-6 sm:p-9 shadow-2xl shadow-black">
        {/* Heading */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#D4AF62]/10 text-[#D4AF62]">
            <UserPlus size={28} />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Create <span className="text-[#D4AF62]">Account</span>
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            Join ShopNexa and discover premium shopping.
          </p>
        </div>

        {/* Sign Up Form UI */}
        <form className="space-y-5">
          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#080808] px-4 transition focus-within:border-[#D4AF62]">
              <UserRound size={18} className="text-[#D4AF62]" />

              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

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
                placeholder="Create a password"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Button */}
          <button
            type="button"
            className="w-full rounded-lg bg-[#D4AF62] py-3.5 font-semibold text-black transition duration-300 hover:bg-[#c49b4d]"
          >
            Create Account
          </button>
        </form>

        {/* Login Link UI */}
        <p className="mt-7 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <NavLink to="/login">
            <span className="font-semibold text-[#D4AF62] hover:text-[#c49b4d]">
              Sign In
            </span>
          </NavLink>
        </p>
      </div>
    </section>
  );
};

export default SignUp;