import { useState } from "react";
import {
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [userInfo, setUserInfo] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const URL = "http://localhost:8000/api/v1/user/register-user";

  const onsubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userInfo),
      });

      const data = await res.json();

      console.log("Status:", res.status);
      console.log("Backend Response:", data);

      if (!res.ok) {
        throw new Error(data.message || data.error || "Registration failed");
      }

      setUserInfo({
        userName: "",
        email: "",
        password: "",
      });
    } catch (error) {
      console.log("Signup Error:", error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT SECTION */}
        <div className="hidden lg:flex relative min-h-[700px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
            alt="Shopping and fashion"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center items-center text-center p-10 xl:p-14 text-white w-full">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-5">
                ✨ Join the SHOPORA community
              </span>

              <h2 className="text-4xl xl:text-5xl font-bold leading-tight mb-5">
                Start your
                <br />
                shopping journey
                <br />
                <span className="text-green-400">with us.</span>
              </h2>

              <p className="text-gray-200 max-w-md leading-7">
                Create your account and discover amazing products, exclusive
                deals, and a shopping experience you'll love.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            <div className="mb-7">
              <p className="text-green-600 font-semibold text-sm mb-2">
                CREATE YOUR ACCOUNT ✨
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Create an account
              </h2>

              <p className="text-gray-500 mt-3 text-sm">
                Join us today and start shopping your favorite products.
              </p>
            </div>

            {/* Signup Form */}
            <form className="space-y-4" onSubmit={onsubmitHandler}>
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    name="userName"
                    required
                    className="w-full h-12 pl-11 pr-4 border border-gray-200 rounded-xl outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                    value={userInfo.userName}
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, userName: e.target.value })
                    }
                  />
                </div>
              </div>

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
                    placeholder="Enter your email"
                    name="email"
                    required
                    className="w-full h-12 pl-11 pr-4 border border-gray-200 rounded-xl outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                    value={userInfo.email}
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, email: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    name="password"
                    required
                    className="w-full h-12 pl-11 pr-12 border border-gray-200 rounded-xl outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                    value={userInfo.password}
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, password: e.target.value })
                    }
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Create Account Button */}
              <button
                type="submit"
                className="w-full h-12 bg-green-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition duration-300 shadow-md shadow-green-600/20"
              >
                Create Account
                <ArrowRight size={18} />
              </button>
            </form>

            {/* Login */}
            <p className="text-center text-sm text-gray-500 mt-6">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-green-600 font-semibold hover:text-green-700"
              >
                Login
              </Link>
            </p>

            {/* Footer */}
            <p className="text-center text-xs text-gray-400 mt-8">
              © 2026 SHOPORA. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
