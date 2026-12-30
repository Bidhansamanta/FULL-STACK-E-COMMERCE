import { Mail, Lock, LogIn, ShoppingBag } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Production API URL
  const URL = `${import.meta.env.VITE_API_URL}/api/v1/user/login-user`;

  // Handle Input Change
  const handleOnchange = (e) => {
    const { name, value } = e.target;

    setUserInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Login Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const res = await axios.post(URL, userInfo, {
        withCredentials: true,
      });

      setSuccess("Login successful!");

      setUserInfo({
        email: "",
        password: "",
      });

      // Get logged-in user information
      const loggedInUser = res.data.message?.userInfo;

      // Redirect after successful login
      setTimeout(() => {
        if (loggedInUser?.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }, 1000);
    } catch (error) {
      console.log("Login Error:", error);

      setError(
        error.response?.data?.message ||
          error.message ||
          "Login failed! Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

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

        {/* Login Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#080808] px-4 transition focus-within:border-[#D4AF62]">
              <Mail size={18} className="text-[#D4AF62]" />

              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                value={userInfo.email}
                onChange={handleOnchange}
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
                name="password"
                required
                placeholder="Enter your password"
                value={userInfo.password}
                onChange={handleOnchange}
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end text-sm">
            <NavLink
              to="/forget-password"
              className="text-[#D4AF62] hover:text-[#c49b4d]"
            >
              Forgot Password?
            </NavLink>
          </div>

          {/* Error Message */}
          {error && (
            <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">
              {error}
            </p>
          )}

          {/* Success Message */}
          {success && (
            <p className="rounded-lg bg-green-500/10 px-3 py-2 text-sm text-green-400">
              {success}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF62] py-3.5 font-semibold text-black transition duration-300 hover:bg-[#c49b4d] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogIn size={19} />
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Sign Up Link */}
        <p className="mt-7 text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <NavLink
            to="/signup"
            className="cursor-pointer font-semibold text-[#D4AF62] hover:text-[#c49b4d]"
          >
            Create Account
          </NavLink>
        </p>
      </div>
    </section>
  );
};

export default Login;
