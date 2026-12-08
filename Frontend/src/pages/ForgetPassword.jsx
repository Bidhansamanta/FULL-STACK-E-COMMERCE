import { Mail, LockKeyhole, ArrowLeft, KeyRound } from "lucide-react";

import { NavLink } from "react-router-dom";

const ForgetPassword = () => {
  return (
    <section className="min-h-screen bg-[#080808] flex items-center justify-center px-4 pt-4 pb-12">
      <div className="w-full max-w-md rounded-2xl border border-[#D4AF62]/20 bg-[#111111] p-6 sm:p-9 shadow-2xl shadow-black">
        {/* Heading */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4AF62]/10 text-[#D4AF62]">
            <KeyRound size={30} />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Forgot <span className="text-[#D4AF62]">Password?</span>
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            Don't worry! Enter your registered email address and we'll help you
            reset your password.
          </p>
        </div>

        {/* Email Form */}
        <form className="space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#080808] px-4 transition focus-within:border-[#D4AF62]">
              <Mail size={18} className="text-[#D4AF62]" />

              <input
                type="email"
                placeholder="Enter your registered email"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Reset Button */}
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF62] py-3.5 font-semibold text-black transition duration-300 hover:bg-[#c49b4d]"
          >
            <LockKeyhole size={18} />
            Reset Password
          </button>
        </form>

        {/* Back to Login */}
        <div className="mt-8 text-center">
          <NavLink
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF62] transition hover:text-[#c49b4d]"
          >
            <ArrowLeft size={16} />
            Back to Login
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default ForgetPassword;
