import { UserRound, Mail, Lock, UserPlus } from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";

const SignUp = () => {
  const [userInfo, setUserInfo] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const URL = `${import.meta.env.VITE_API_URL}/api/v1/user/register-user`;

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setUserInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Form Submission
  const onsubmitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const res = await axios.post(URL, userInfo, {
        withCredentials: true,
      });

      const message = res.data?.message;

      setSuccess(
        typeof message === "string" ? message : "Registration Successful!",
      );

      setUserInfo({
        userName: "",
        email: "",
        password: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } catch (error) {
      const message = error.response?.data?.message;

      setError(
        typeof message === "string"
          ? message
          : "Registration failed. Please try again.",
      );

      console.error("Registration Error:", error.response?.data || error);
    } finally {
      setLoading(false);
    }
  };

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

        <form className="space-y-5" onSubmit={onsubmitHandler}>
          {/* Username */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Username
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#080808] px-4 focus-within:border-[#D4AF62]">
              <UserRound size={18} className="text-[#D4AF62]" />

              <input
                type="text"
                name="userName"
                placeholder="Enter your username"
                required
                value={userInfo.userName}
                onChange={handleChange}
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#080808] px-4 focus-within:border-[#D4AF62]">
              <Mail size={18} className="text-[#D4AF62]" />

              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                value={userInfo.email}
                onChange={handleChange}
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#080808] px-4 focus-within:border-[#D4AF62]">
              <Lock size={18} className="text-[#D4AF62]" />

              <input
                type="password"
                name="password"
                required
                placeholder="Create a password"
                value={userInfo.password}
                onChange={handleChange}
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Error Message */}
          {error && <p className="text-sm text-red-500">{error}</p>}

          {/* Success Message */}
          {success && <p className="text-sm text-green-500">{success}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#D4AF62] py-3.5 font-semibold text-black transition duration-300 hover:bg-[#c49b4d] disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-7 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <NavLink
            to="/login"
            className="font-semibold text-[#D4AF62] hover:text-[#c49b4d]"
          >
            Sign In
          </NavLink>
        </p>
      </div>
    </section>
  );
};

export default SignUp;
