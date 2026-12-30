import { Users, UserRound, UserX, Pencil, Trash2, X } from "lucide-react";

import HeaderText from "../components/HeaderText";
import OverviewCard from "../components/Overview";
import { useContext, useState } from "react";
import TableHead from "../components/TableHead";
import SearchInput from "../components/SearchInput";
import { UserContext } from "../../context/User/UserContext";
import axios from "axios";

const DELETE_URL = `${import.meta.env.VITE_API_URL}/api/v1/user/delete-user`;

const UPDATE_URL = `${import.meta.env.VITE_API_URL}/api/v1/user/update-user`;

const Coutomers = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // User Preview Modal
  const [previewUser, setPreviewUser] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const [updateData, setUpdateData] = useState({
    userName: "",
    email: "",
    role: "",
  });

  const { user = [], setUser } = useContext(UserContext);

  // Active Customers
  const ActiveCoustomers = user.filter((item) => item.isActive === true);

  // Inactive Customers
  const inActiveCoustomers = user.filter((item) => item.isActive === false);

  // Check Admin Account
  const isAdminAccount = (item) => item.role === "admin";

  // Open User Preview
  const handleUserPreview = (item) => {
    setPreviewUser(item);
    setIsPreviewOpen(true);
  };

  // Close User Preview
  const closeUserPreview = () => {
    setIsPreviewOpen(false);
    setPreviewUser(null);
  };

  // Delete User
  const handleDeleteButton = async (userId) => {
    const selectedUser = user.find((item) => item._id === userId);

    // Prevent deleting any Admin account
    if (selectedUser?.role === "admin") {
      alert("Admin accounts cannot be deleted.");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?",
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${DELETE_URL}/${userId}`, {
        withCredentials: true,
      });

      setUser((prev) => prev.filter((item) => item._id !== userId));
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  // Search Customers
  const filterSearch = user.filter((item) => {
    const search = searchTerm.trim().toLowerCase();

    return (
      item._id?.toLowerCase().includes(search) ||
      item.userName?.toLowerCase().includes(search) ||
      item.email?.toLowerCase().includes(search) ||
      String(item._id || "")
        .toLowerCase()
        .includes(search)
    );
  });

  // Open Edit Modal
  const handleEditButton = (item) => {
    // Prevent updating any Admin account
    if (item.role === "admin") {
      return;
    }

    setSelectedUser(item);

    setUpdateData({
      userName: item.userName || "",
      email: item.email || "",
      role: item.role || "user",
    });

    setIsEditOpen(true);
  };

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setUpdateData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update User
  const handleUpdateButton = async (e) => {
    e.preventDefault();

    if (!selectedUser) return;

    // Prevent updating any Admin account
    if (selectedUser.role === "admin") {
      setIsEditOpen(false);
      setSelectedUser(null);
      return;
    }

    try {
      setLoading(true);

      await axios.put(`${UPDATE_URL}/${selectedUser._id}`, updateData, {
        withCredentials: true,
      });

      setUser((prev) =>
        prev.map((item) =>
          item._id === selectedUser._id ? { ...item, ...updateData } : item,
        ),
      );

      setIsEditOpen(false);
      setSelectedUser(null);
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  const customerHeadColumns = [
    { key: "name", label: "Customer" },
    { key: "email", label: "Email" },
    { key: "status", label: "Status" },
    { key: "role", label: "Role" },
    { key: "actions", label: "Actions", className: "text-center" },
  ];


  

  return (
    <div className="min-h-screen bg-[#080808] text-white p-5 sm:p-7 lg:p-9">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-9">
        <HeaderText
          heading="Customers"
          text="Manage your customers and view their activity."
        />
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-9">
        <OverviewCard
          title="Total Customers"
          value={user.length}
          description="Registered customers"
          icon={Users}
          iconBg="bg-[#D4AF62]/10"
          iconColor="text-[#D4AF62]"
        />

        <OverviewCard
          title="Active Customers"
          value={ActiveCoustomers.length}
          description="Currently active"
          icon={UserRound}
          iconBg="bg-green-500/10"
          iconColor="text-green-500"
        />

        <OverviewCard
          title="InActive Customers"
          value={inActiveCoustomers.length}
          description="Premium customers"
          icon={UserX}
          iconBg="bg-red-500/10"
          iconColor="text-red-400"
        />
      </div>

      {/* Customer Table */}
      <div className="bg-[#111111] border border-white/10 rounded-2xl overflow-hidden shadow-lg shadow-black/20">
        {/* Table Header */}
        <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <h2 className="text-lg font-semibold text-white">All Customers</h2>

            <p className="text-sm text-gray-500 mt-1">
              View and manage your registered customers.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full sm:w-80">
            <SearchInput search={searchTerm} setSearch={setSearchTerm} />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <TableHead columns={customerHeadColumns} />

            <tbody className="divide-y divide-white/[0.06]">
              {filterSearch.length > 0 ? (
                filterSearch.map((item) => (
                  <tr
                    key={item._id}
                    className="hover:bg-white/[0.025] transition-colors duration-200"
                  >
                    {/* Customer */}
                    <td className="px-6 py-5">
                      <div
                        onClick={() => handleUserPreview(item)}
                        className="font-medium text-white cursor-pointer hover:text-[#D4AF62] transition"
                      >
                        {item.userName}
                      </div>

                      <p
                        onClick={() => handleUserPreview(item)}
                        className="text-xs text-gray-500 mt-1 cursor-pointer hover:text-[#D4AF62] transition"
                      >
                        {`CUS-${item._id}`}
                      </p>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-5 text-sm text-gray-400">
                      {item.email}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${
                          item.isActive
                            ? "bg-green-500/10 text-green-400 border-green-500/20"
                            : "bg-red-500/10 text-red-400 border-red-500/20"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.isActive ? "bg-green-400" : "bg-red-400"
                          }`}
                        />

                        {item.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    {/* Role */}
                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium capitalize border ${
                          item.role === "admin"
                            ? "bg-[#D4AF62]/10 text-[#D4AF62] border-[#D4AF62]/20"
                            : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                        }`}
                      >
                        {item.role === "admin" ? "Admin" : "User"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-5 text-center text-gray-500">
                      <div className="flex justify-center gap-2">
                        {/* Edit Button */}
                        <button
                          onClick={() => handleEditButton(item)}
                          disabled={isAdminAccount(item)}
                          title={
                            isAdminAccount(item)
                              ? "Admin accounts cannot be updated"
                              : "Edit Customer"
                          }
                          className="p-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-blue-500/10"
                        >
                          <Pencil size={17} />
                        </button>

                        {/* Delete Button */}
                        <button
                          onClick={() => handleDeleteButton(item._id)}
                          disabled={isAdminAccount(item)}
                          title={
                            isAdminAccount(item)
                              ? "Admin accounts cannot be deleted"
                              : "Delete Customer"
                          }
                          className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-red-500/10"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-12 text-gray-500 text-sm"
                  >
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-white/10 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Showing{" "}
            <span className="text-white font-medium">
              {filterSearch.length}
            </span>{" "}
            customers
          </p>

          <p className="text-xs text-[#D4AF62] font-medium tracking-wide">
            ShopORA Admin
          </p>
        </div>
      </div>

      {/* Edit User Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-[#111111] border border-white/10 rounded-2xl shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/10">
              <div>
                <h2 className="text-xl font-bold">
                  Edit <span className="text-[#D4AF62]">Customer</span>
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  Update customer information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsEditOpen(false);
                  setSelectedUser(null);
                }}
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Form */}
            <form
              onSubmit={handleUpdateButton}
              className="p-5 sm:p-6 space-y-5"
            >
              {/* User Name */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  User Name
                </label>

                <input
                  type="text"
                  name="userName"
                  value={updateData.userName}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#080808] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF62] transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={updateData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#080808] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF62] transition"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Customer Role
                </label>

                <select
                  name="role"
                  value={updateData.role}
                  onChange={handleChange}
                  className="w-full bg-[#080808] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF62] transition"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditOpen(false);
                    setSelectedUser(null);
                  }}
                  className="px-5 py-3 rounded-xl border border-white/10 text-gray-400 hover:text-white transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-3 rounded-xl bg-[#D4AF62] hover:bg-[#c49b4f] text-black font-semibold disabled:opacity-50 transition"
                >
                  {loading ? "Updating..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* User Preview Modal */}
      {isPreviewOpen && previewUser && (
        <div
          onClick={closeUserPreview}
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#111111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div>
                <h2 className="text-xl font-bold text-white">
                  Customer <span className="text-[#D4AF62]">Details</span>
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  View customer information.
                </p>
              </div>

              <button
                type="button"
                onClick={closeUserPreview}
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* User Profile */}
            <div className="p-6">
              <div className="flex flex-col items-center text-center pb-6 border-b border-white/10">
                <div className="w-20 h-20 rounded-full bg-[#D4AF62]/10 border border-[#D4AF62]/20 flex items-center justify-center mb-4">
                  <UserRound size={35} className="text-[#D4AF62]" />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {previewUser.userName || "N/A"}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {previewUser.email || "No email available"}
                </p>

                <span
                  className={`mt-3 px-3 py-1 rounded-full text-xs font-medium border ${
                    previewUser.role === "admin"
                      ? "bg-[#D4AF62]/10 text-[#D4AF62] border-[#D4AF62]/20"
                      : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                  }`}
                >
                  {previewUser.role || "User"}
                </span>
              </div>

              {/* User Information */}
              <div className="space-y-4 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-500">User ID</span>

                  <span className="text-sm text-gray-300 break-all text-right">
                    {previewUser._id || "N/A"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Username</span>

                  <span className="text-sm text-white">
                    {previewUser.userName || "N/A"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-500">Email</span>

                  <span className="text-sm text-white break-all text-right">
                    {previewUser.email || "N/A"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Account Status</span>

                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      previewUser.isActive
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {previewUser.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Joined Date</span>

                  <span className="text-sm text-white">
                    {previewUser.createdAt
                      ? new Date(previewUser.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )
                      : "N/A"}
                  </span>
                </div>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={closeUserPreview}
                className="w-full mt-7 py-3 rounded-xl bg-[#D4AF62] hover:bg-[#c49b4f] text-black font-semibold transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Coutomers;
