
import { useState } from "react";
import { Mail, ArrowLeft, ArrowRight, ShoppingBag, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) return;

    // UI only - connect your backend forgot password API here
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT SECTION */}
        <div className="hidden lg:flex relative min-h-[600px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
            alt="Fashion shopping"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

          <div className="relative z-10 flex flex-col justify-between p-10 xl:p-14 text-white w-full">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <ShoppingBag size={27} />

              <h1 className="text-2xl font-extrabold tracking-wide">
                SHOP<span className="text-green-400">ORA</span>
              </h1>
            </Link>

            {/* Content */}
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-5">
                🛍️ Shopping made simple
              </span>

              <h2 className="text-4xl xl:text-5xl font-bold leading-tight mb-5">
                Your style.
                <br />
                Your choice.
                <br />
                <span className="text-green-400">Your SHOPORA.</span>
              </h2>

              <p className="text-gray-200 max-w-md leading-7">
                Discover products you love and enjoy a seamless shopping
                experience every time you visit us.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <Link
              to="/"
              className="lg:hidden flex items-center justify-center gap-2 mb-8"
            >
              <ShoppingBag className="text-green-600" size={26} />

              <h1 className="text-2xl font-extrabold">
                SHOP<span className="text-green-600">ORA</span>
              </h1>
            </Link>

            {!submitted ? (
              <>
                {/* Heading */}
                <div className="mb-8">
                  <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-5">
                    <Mail className="text-green-600" size={25} />
                  </div>

                  <p className="text-green-600 font-semibold text-sm mb-2">
                    PASSWORD RECOVERY
                  </p>

                  <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                    Forgot password?
                  </h2>

                  <p className="text-gray-500 mt-3 text-sm leading-6">
                    No worries! Enter your email address and we'll help you
                    reset your password.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        required
                        className="w-full h-12 pl-11 pr-4 border border-gray-200 rounded-xl outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full h-12 bg-green-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition duration-300 shadow-md shadow-green-600/20"
                  >
                    Send Reset Link
                    <ArrowRight size={18} />
                  </button>
                </form>

                {/* Back to Login */}
                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-green-600 font-medium mt-7 transition"
                >
                  <ArrowLeft size={16} />
                  Back to Login
                </Link>
              </>
            ) : (
              /* Success State */
              <div className="text-center">

                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="text-green-600" size={32} />
                </div>

                <p className="text-green-600 font-semibold text-sm mb-2">
                  EMAIL SUBMITTED
                </p>

                <h2 className="text-3xl font-bold text-gray-900">
                  Check your email
                </h2>

                <p className="text-gray-500 mt-4 text-sm leading-6">
                  If an account exists with{" "}
                  <span className="font-medium text-gray-700">{email}</span>,
                  you may receive instructions to reset your password.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="text-green-600 text-sm font-medium hover:text-green-700 mt-6"
                >
                  Try another email
                </button>

                <Link
                  to="/login"
                  className="w-full h-12 mt-6 bg-green-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition"
                >
                  Back to Login
                  <ArrowRight size={18} />
                </Link>
              </div>
            )}

            {/* Footer */}
            <p className="text-center text-xs text-gray-400 mt-10">
              © 2026 SHOPORA. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
