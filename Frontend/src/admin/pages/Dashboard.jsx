import { useEffect, useState } from "react";
import axios from "axios";

import {
  Users,
  Package,
  ShoppingBag,
  IndianRupee,
  TrendingUp,
  X,
  UserRound,
  Tag,
  Boxes,
  LoaderCircle,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Preview Modal States
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  const navigate = useNavigate();

  const API = `${import.meta.env.VITE_API_URL}/api/v1`;

  // Fetch Dashboard Data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [userRes, productRes, orderRes] = await Promise.all([
        axios.get(`${API}/user/all-user`, {
          withCredentials: true,
        }),

        axios.get(`${API}/product/all-products`),

        axios.get(`${API}/order/all-orders`, {
          withCredentials: true,
        }),
      ]);

      setUsers(
        Array.isArray(userRes.data.message.users)
          ? userRes.data.message.users
          : [],
      );

      setProducts(
        Array.isArray(productRes.data.message) ? productRes.data.message : [],
      );

      setOrders(Array.isArray(orderRes.data.data) ? orderRes.data.data : []);
    } catch (err) {
      console.error("Dashboard Error:", err.response?.data || err);

      setError(err.response?.data?.message || "Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Open User Preview
  const handleUserPreview = (user) => {
    if (!user || typeof user !== "object") return;

    setSelectedUser(user);
    setSelectedProduct(null);
    setActiveModal("user");
  };

  // Open Product Preview
  const handleProductPreview = (product) => {
    setSelectedProduct(product);
    setSelectedUser(null);
    setActiveModal("product");
  };

  // Close Preview
  const closePreview = () => {
    setActiveModal(null);
    setSelectedUser(null);
    setSelectedProduct(null);
  };

  // Calculate Total Order Value
  const totalRevenue = orders.reduce((total, order) => {
    const orderTotal = order.orderItem?.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    return total + (orderTotal || 0);
  }, 0);

  // Dashboard Statistics
  const stats = [
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
    },
    {
      title: "Total Products",
      value: products.length,
      icon: Package,
    },
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
    },
    {
      title: "Total Order Value",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
    },
  ];

  // Recent Data
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const recentProducts = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#080808] flex flex-col items-center justify-center">
        <LoaderCircle
          size={45}
          strokeWidth={2}
          className="text-[#D4AF62] animate-spin"
        />

        <p className="text-gray-400 mt-4 text-sm">Loading Dashboard...</p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="min-h-screen bg-[#080808] flex flex-col items-center justify-center gap-4">
        <p className="text-red-500">Please First Login</p>

        <button
          onClick={() => navigate("/login")}
          className="bg-[#D4AF62] text-black px-5 py-2 rounded-lg font-semibold"
        >
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Admin Dashboard
          </h1>

          <p className="text-gray-400 mt-2 text-sm">
            Welcome back! Here's your store overview.
          </p>
        </div>

        <button
          onClick={fetchDashboardData}
          className="flex items-center justify-center gap-2 bg-[#D4AF62] text-black px-5 py-3 rounded-lg font-semibold hover:bg-[#c49b4d] transition"
        >
          <TrendingUp size={18} />
          Refresh Data
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="bg-[#111111] border border-white/10 rounded-xl p-5 hover:border-[#D4AF62]/50 transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">{item.title}</p>

                  <h2 className="text-2xl font-bold text-white mt-3">
                    {item.value}
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl bg-[#D4AF62]/10 flex items-center justify-center text-[#D4AF62]">
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="bg-[#111111] border border-white/10 rounded-xl p-5 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <ShoppingBag className="text-[#D4AF62]" size={22} />

          <h2 className="text-xl font-semibold text-white">Recent Orders</h2>
        </div>

        {recentOrders.length === 0 ? (
          <p className="text-gray-400 text-sm">No orders found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[650px]">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 text-sm">
                  <th className="py-3">Order ID</th>
                  <th className="py-3">Customer</th>
                  <th className="py-3">Date</th>
                  <th className="py-3">Amount</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => {
                  const amount =
                    order.orderItem?.reduce(
                      (sum, item) => sum + item.price * item.quantity,
                      0,
                    ) || 0;

                  return (
                    <tr
                      key={order._id}
                      className="border-b border-white/5 text-sm"
                    >
                      <td className="py-4 text-[#D4AF62]">
                        #{order._id.slice(-8)}
                      </td>

                      <td className="py-4">
                        <button
                          type="button"
                          onClick={() => handleUserPreview(order.user)}
                          disabled={
                            !order.user || typeof order.user !== "object"
                          }
                          className="text-white hover:text-[#D4AF62] transition text-left disabled:cursor-default"
                        >
                          {order.user?.userName || "Unknown"}
                        </button>
                      </td>

                      <td className="py-4 text-gray-400">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>

                      <td className="py-4 text-white font-semibold">
                        ₹{amount.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Products */}
      <div className="bg-[#111111] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-3 mb-6">
          <Package className="text-[#D4AF62]" size={22} />

          <h2 className="text-xl font-semibold text-white">Recent Products</h2>
        </div>

        {recentProducts.length === 0 ? (
          <p className="text-gray-400 text-sm">No products found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[650px]">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 text-sm">
                  <th className="py-3">Product</th>
                  <th className="py-3">Category</th>
                  <th className="py-3">Price</th>
                  <th className="py-3">Stock</th>
                </tr>
              </thead>

              <tbody>
                {recentProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="border-b border-white/5 text-sm"
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleProductPreview(product)}
                          className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 hover:border-[#D4AF62] transition shrink-0"
                        >
                          <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleProductPreview(product)}
                          className="text-white font-medium text-left hover:text-[#D4AF62] transition"
                        >
                          {product.title}
                        </button>
                      </div>
                    </td>

                    <td className="py-4 text-gray-400">{product.category}</td>

                    <td className="py-4 text-white">₹{product.price}</td>

                    <td className="py-4">
                      <span
                        className={
                          product.stock > 0 ? "text-green-400" : "text-red-400"
                        }
                      >
                        {product.stock}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User Preview Popup */}
      {activeModal === "user" && selectedUser && (
        <div
          onClick={closePreview}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#111111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div>
                <h2 className="text-xl font-bold text-white">
                  User <span className="text-[#D4AF62]">Details</span>
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  View customer information.
                </p>
              </div>

              <button
                type="button"
                onClick={closePreview}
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
                  {selectedUser.userName ||
                    selectedUser.fullName ||
                    "Unknown User"}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {selectedUser.email || "No email available"}
                </p>

                <span
                  className={`mt-3 px-3 py-1 rounded-full text-xs font-medium border ${
                    selectedUser.role === "admin"
                      ? "bg-[#D4AF62]/10 text-[#D4AF62] border-[#D4AF62]/20"
                      : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                  }`}
                >
                  {selectedUser.role || "Customer"}
                </span>
              </div>

              {/* User Information */}
              <div className="space-y-4 pt-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-500">User ID</span>

                  <span className="text-sm text-gray-300 break-all text-right">
                    {selectedUser._id || "N/A"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Username</span>

                  <span className="text-sm text-white">
                    {selectedUser.userName || "N/A"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-gray-500">Email</span>

                  <span className="text-sm text-white break-all text-right">
                    {selectedUser.email || "N/A"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Account Status</span>

                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      selectedUser.isActive
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {selectedUser.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Joined Date</span>

                  <span className="text-sm text-white">
                    {selectedUser.createdAt
                      ? new Date(selectedUser.createdAt).toLocaleDateString(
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
                onClick={closePreview}
                className="w-full mt-7 py-3 rounded-xl bg-[#D4AF62] hover:bg-[#c49b4f] text-black font-semibold transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Preview Popup */}
      {activeModal === "product" && selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closePreview}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#111111] border border-white/10 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/10">
              <div>
                <h2 className="text-xl font-bold text-white">
                  Product <span className="text-[#D4AF62]">Details</span>
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  Product information.
                </p>
              </div>

              <button
                type="button"
                onClick={closePreview}
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Product Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 p-5 sm:p-7">
              {/* Image */}
              <div className="bg-[#080808] border border-white/10 rounded-2xl p-4 flex items-center justify-center min-h-[280px]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-full h-full max-h-[350px] object-contain rounded-xl"
                />
              </div>

              {/* Details */}
              <div>
                <span
                  className={`inline-block px-3 py-1.5 rounded-full text-xs mb-4 ${
                    Number(selectedProduct.stock) > 0
                      ? "bg-green-500/10 text-green-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {Number(selectedProduct.stock) > 0
                    ? "In Stock"
                    : "Out of Stock"}
                </span>

                <h3 className="text-2xl font-bold text-white leading-snug">
                  {selectedProduct.title}
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  SKU: {selectedProduct.sku || "N/A"}
                </p>

                <div className="mt-6 text-3xl font-bold text-[#D4AF62]">
                  ₹{selectedProduct.price}
                </div>

                <div className="mt-7 space-y-5">
                  <div className="flex items-center gap-3 text-sm">
                    <Tag size={18} className="text-[#D4AF62]" />

                    <span className="text-gray-500">Category:</span>

                    <span className="text-white">
                      {selectedProduct.category || "N/A"}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Boxes size={18} className="text-[#D4AF62]" />

                    <span className="text-gray-500">Stock:</span>

                    <span className="text-white">
                      {selectedProduct.stock ?? 0} units
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Package size={18} className="text-[#D4AF62]" />

                    <span className="text-gray-500">Product ID:</span>

                    <span className="text-white text-xs break-all">
                      {selectedProduct._id}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
