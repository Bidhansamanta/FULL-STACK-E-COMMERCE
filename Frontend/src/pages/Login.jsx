import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useNavigate } from "react-router";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [userInfo, setUserInfo] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const usenagivate = useNavigate();

  const URL = "http://localhost:8000/api/v1/user/login-user";

  const onsubmitHandler = (e) => {
    e.preventDefault();

    fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(userInfo),
    })
      .then((res) => res.json())
      .then(() => setUserInfo({ email: "", password: "" }))
      .catch((error) => console.log(error));

    setTimeout(() => {
      usenagivate("/");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT SECTION */}
        <div className="hidden lg:flex relative min-h-[650px] bg-green-700 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
            alt="Shopping fashion collection"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center items-center text-center p-10 xl:p-14 text-white w-full">
            {/* Content */}
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm mb-5">
                ✨ Your style, your story
              </span>

              <h2 className="text-4xl xl:text-5xl font-bold leading-tight mb-5">
                Discover your
                <br />
                style. Shop your
                <br />
                <span className="text-green-400">way.</span>
              </h2>

              <p className="text-gray-200 max-w-md leading-7">
                Explore the latest trends, discover unique products, and find
                everything you love in one place.
              </p>

              <div className="flex items-center justify-center gap-2 mt-8">
                <span className="w-8 h-1 bg-white rounded-full" />
                <span className="w-3 h-1 bg-white/50 rounded-full" />
                <span className="w-3 h-1 bg-white/50 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION - LOGIN FORM */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            {/* Heading */}
            <div className="mb-8">
              <p className="text-green-600 font-semibold text-sm mb-2">
                WELCOME BACK 👋
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Login to your account
              </h2>

              <p className="text-gray-500 mt-3 text-sm">
                Welcome back! Please enter your details.
              </p>
            </div>

            {/* Login Form */}
            <form className="space-y-5" onSubmit={onsubmitHandler}>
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
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">
                    Password
                  </label>
                </div>

                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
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

              {/* Forgot Password */}
              <div>
                <NavLink
                  to="/forgot-password"
                  className="text-sm text-green-600 hover:text-green-700 font-medium"
                >
                  Forgot password?
                </NavLink>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full h-12 bg-green-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition duration-300 shadow-md shadow-green-600/20"
              >
                Login to Account
                <ArrowRight size={18} />
              </button>
            </form>

            {/* Signup */}
            <p className="text-center text-sm text-gray-500 mt-7">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-green-600 font-semibold hover:text-green-700"
              >
                Sign up
              </Link>
            </p>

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

export default Login;
