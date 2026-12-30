import {
  KeyRound,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const ResetPassword = ({ isOpen = true, onClose }) => {
  const navigate = useNavigate();
  const { refreshToken } = useParams();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      navigate("/login");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    if (!refreshToken) {
      setError("Invalid or missing password reset link.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/v1/user/reset-password/${refreshToken}`,
        {
          password,
          confirmPassword,
        },
      );

      setSuccess(
        response.data.message || "Your password has been reset successfully.",
      );

      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to reset password. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-md px-4 py-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-[#D4AF62]/20 bg-[#111111] p-6 sm:p-9 shadow-2xl shadow-black/50"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-gray-500 hover:bg-white/5 hover:text-white transition"
          aria-label="Close popup"
        >
          <X size={20} />
        </button>

        {/* Heading */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4AF62]/10 text-[#D4AF62]">
            <KeyRound size={30} />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Reset <span className="text-[#D4AF62]">Password</span>
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            Create a new password for your account. Make sure it's strong and
            secure.
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-5 flex items-start gap-3 rounded-lg border border-green-500/20 bg-green-500/10 p-4">
            <CheckCircle2
              size={20}
              className="mt-0.5 shrink-0 text-green-500"
            />

            <p className="text-sm leading-6 text-green-400">{success}</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4">
            <AlertCircle size={20} className="mt-0.5 shrink-0 text-red-500" />

            <p className="text-sm leading-6 text-red-400">{error}</p>
          </div>
        )}

        {/* Reset Password Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* New Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              New Password
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#080808] px-4 transition focus-within:border-[#D4AF62]">
              <LockKeyhole size={18} className="shrink-0 text-[#D4AF62]" />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter new password"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
                required
                minLength={6}
                disabled={loading}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-500 transition hover:text-[#D4AF62]"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Confirm Password
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#080808] px-4 transition focus-within:border-[#D4AF62]">
              <LockKeyhole size={18} className="shrink-0 text-[#D4AF62]" />

              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setError("");
                }}
                placeholder="Confirm your new password"
                className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-600"
                required
                minLength={6}
                disabled={loading}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-gray-500 transition hover:text-[#D4AF62]"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Reset Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF62] py-3.5 font-semibold text-black transition duration-300 hover:bg-[#c49b4d] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Updating Password...
              </>
            ) : (
              <>
                <LockKeyhole size={18} />
                Update Password
              </>
            )}
          </button>
        </form>

        {/* Back to Login */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4AF62] transition hover:text-[#c49b4d]"
          >
            <ArrowLeft size={16} />
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
