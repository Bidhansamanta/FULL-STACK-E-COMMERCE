import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  Package,
  ShoppingBag,
  IndianRupee,
  TrendingUp,
  Clock,
} from "lucide-react";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  console.log(users);

  const API = "http://localhost:8000/api/v1";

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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#D4AF62] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-400 mt-4">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#080808] flex flex-col items-center justify-center gap-4">
        <p className="text-red-500">{error}</p>

        <button
          onClick={fetchDashboardData}
          className="bg-[#D4AF62] text-black px-5 py-2 rounded-lg font-semibold"
        >
          Try Again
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

                      <td className="py-4 text-white">
                        {order.user?.userName || "Unknown"}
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
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-12 h-12 object-cover rounded-lg"
                        />

                        <span className="text-white font-medium">
                          {product.title}
                        </span>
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
    </div>
  );
};

export default Dashboard;
