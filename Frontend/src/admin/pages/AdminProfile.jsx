
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  ArrowLeft,
  LayoutDashboard,
} from "lucide-react";
import { ProfileContext } from "../../context/Profile/ProfileContext";

const AdminProfile = () => {
  const { profile, loading } = useContext(ProfileContext);
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#080808]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#D4AF62] border-t-transparent" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#080808] text-gray-400">
        Admin profile not found.
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#080808] px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">

        <button
          onClick={() => navigate("/admin")}
          className="mb-8 flex items-center gap-2 rounded-lg border border-[#D4AF62]/40 px-5 py-3 text-sm font-medium text-[#D4AF62] transition hover:bg-[#D4AF62] hover:text-black"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-[#D4AF62]">
            Account Settings
          </p>
          <h1 className="mt-2 text-3xl font-semibold">Admin Profile</h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage your administrator account information.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111]">
          <div className="h-36 bg-gradient-to-r from-[#3b2e16] via-[#8b6b32] to-[#D4AF62]" />

          <div className="px-6 pb-8 sm:px-10">
            <div className="-mt-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-[#111111] bg-[#D4AF62] text-black">
                <UserRound size={42} />
              </div>

              <span className="flex w-fit items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-400">
                <ShieldCheck size={16} />
                Administrator
              </span>
            </div>

            <div className="mt-5">
              <h2 className="text-2xl font-semibold">
                {profile.userName || profile.fullName || "Admin"}
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                {profile.email || "Email not available"}
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-7">
              <h3 className="mb-5 text-lg font-semibold">
                Personal Information
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#171717] p-5">
                  <div className="mb-3 flex items-center gap-3 text-[#D4AF62]">
                    <UserRound size={19} />
                    <span className="text-sm">Full Name</span>
                  </div>
                  <p className="font-medium">
                    {profile.userName || profile.fullName || "Not available"}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#171717] p-5">
                  <div className="mb-3 flex items-center gap-3 text-[#D4AF62]">
                    <Mail size={19} />
                    <span className="text-sm">Email Address</span>
                  </div>
                  <p className="break-all font-medium">
                    {profile.email || "Not available"}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#171717] p-5">
                  <div className="mb-3 flex items-center gap-3 text-[#D4AF62]">
                    <ShieldCheck size={19} />
                    <span className="text-sm">Account Role</span>
                  </div>
                  <p className="font-medium">{profile.role || "Admin"}</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#171717] p-5">
                  <div className="mb-3 flex items-center gap-3 text-[#D4AF62]">
                    <CalendarDays size={19} />
                    <span className="text-sm">Account Status</span>
                  </div>
                  <p className="font-medium text-green-400">
                    {profile.isActive ? "Active" : "Not available"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminProfile;