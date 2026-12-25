import { useEffect, useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import axios from "axios";

import {
  ArrowLeft,
  Package,
  ShoppingBag,
  CalendarDays,
  CreditCard,
  Receipt,
  RefreshCw,
  ShoppingCart,
  CircleCheck,
} from "lucide-react";

const ORDER_URL = "http://localhost:8000/api/v1/order/my-orders";

const MyOrders = () => {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMyOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(ORDER_URL, {
        withCredentials: true,
      });

      const orderData = res.data.data;

      setOrders(Array.isArray(orderData) ? orderData : []);
    } catch (err) {
      console.error("Fetch orders error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to fetch your orders. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(price || 0);
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusStyle = (status) => {
    const value = status?.toLowerCase();

    if (value === "delivered") {
      return "bg-green-500/10 text-green-400 border-green-500/20";
    }

    if (value === "cancelled") {
      return "bg-red-500/10 text-red-400 border-red-500/20";
    }

    if (value === "shipped") {
      return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    }

    return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-[#090909] flex items-center justify-center">
        <div className="text-center">
          <ClipLoader color="#c6a15b" size={40} speedMultiplier={0.8} />

          <p className="text-gray-400 mt-4">
            Loading your orders...
          </p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-[#090909] flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 flex items-center justify-center text-red-400 mb-5">
            <Package size={30} />
          </div>

          <h2 className="text-white text-xl font-semibold mb-2">
            Something Went Wrong
          </h2>

          <p className="text-red-400 mb-6 text-sm">
            {error}
          </p>

          <button
            onClick={fetchMyOrders}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#c6a15b] text-black rounded-full font-semibold hover:bg-[#d8b875] transition"
          >
            <RefreshCw size={17} />
            Try Again
          </button>

          <button
            onClick={() => navigate("/profile")}
            className="block mx-auto mt-5 text-gray-400 hover:text-[#c6a15b] text-sm transition"
          >
            Back to My Account
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] text-white px-4 sm:px-8 lg:px-16 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto">

        {/* Top Navigation */}
        <div className="flex items-center justify-between mb-8">

          <button
            onClick={() => navigate("/profile")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#c6a15b]/40 text-[#c6a15b] text-sm font-medium hover:bg-[#c6a15b] hover:text-black transition duration-300 group"
          >
            <ArrowLeft
              size={17}
              className="group-hover:-translate-x-1 transition"
            />
            Back to My Account
          </button>

          <div className="hidden sm:flex items-center gap-2 text-[#c6a15b]">
            <ShoppingBag size={19} />
            <span className="text-xs tracking-[2px] uppercase font-semibold">
              ShopORA
            </span>
          </div>
        </div>

        {/* Page Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-[#c6a15b] uppercase tracking-[4px] text-sm mb-3">
            <Package size={16} />
            Your Account
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold">
            My <span className="text-[#c6a15b]">Orders</span>
          </h1>

          <p className="text-gray-400 mt-3">
            Track and manage all your purchases in one place.
          </p>
        </div>

        {/* Order Count */}
        <div className="mb-8 border border-white/10 bg-[#111] rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm">
              Total Orders
            </p>

            <h2 className="text-3xl font-semibold text-[#c6a15b] mt-1">
              {orders.length}
            </h2>
          </div>

          <div className="w-14 h-14 rounded-xl bg-[#c6a15b]/10 flex items-center justify-center text-[#c6a15b]">
            <Receipt size={27} />
          </div>
        </div>

        {/* Empty State */}
        {orders.length === 0 ? (
          <div className="border border-white/10 bg-[#111] rounded-2xl py-20 px-5 text-center">

            <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-[#c6a15b]/10 flex items-center justify-center text-[#c6a15b]">
              <ShoppingBag size={35} />
            </div>

            <h2 className="text-xl font-semibold mb-2">
              No Orders Yet
            </h2>

            <p className="text-gray-400 mb-7 text-sm">
              You haven't placed any orders yet. Start exploring our collection.
            </p>

            <NavLink
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#c6a15b] text-black px-7 py-3 rounded-full font-semibold hover:bg-[#d8b875] transition"
            >
              <ShoppingCart size={18} />
              Start Shopping
            </NavLink>
          </div>
        ) : (

          /* Orders List */
          <div className="space-y-7">

            {orders.map((order) => {
              const items = order.orderItem || order.orderItems || [];

              return (
                <div
                  key={order._id}
                  className="border border-white/10 bg-[#111] rounded-2xl overflow-hidden hover:border-[#c6a15b]/30 transition duration-300"
                >

                  {/* Order Header */}
                  <div className="p-5 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">

                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider flex items-center gap-2">
                        <Receipt size={14} />
                        Order ID
                      </p>

                      <p className="text-sm font-medium mt-2 break-all">
                        #{order._id}
                      </p>

                      <p className="text-gray-400 text-sm mt-3 flex items-center gap-2">
                        <CalendarDays size={15} />
                        Ordered on {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">

                      <span
                        className={`px-4 py-2 rounded-full text-xs border font-medium ${getStatusStyle(
                          order.orderStatus
                        )}`}
                      >
                        {order.orderStatus || "Processing"}
                      </span>

                      <span className="text-[#c6a15b] font-semibold text-lg">
                        {formatPrice(order.totalPrice)}
                      </span>
                    </div>
                  </div>

                  {/* Products */}
                  <div className="p-5 sm:p-6 space-y-5">

                    {items.map((item, index) => (
                      <div
                        key={item._id || item.product || index}
                        className="flex gap-4 items-center"
                      >

                        {/* Product Image */}
                        <div className="w-20 h-20 shrink-0 bg-[#1c1c1c] rounded-xl overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name || item.title || "Product"}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-white truncate">
                            {item.name || item.title || "Product"}
                          </h3>

                          <p className="text-gray-400 text-sm mt-1">
                            Quantity: {item.quantity}
                          </p>

                          <p className="text-[#c6a15b] text-sm mt-1">
                            {formatPrice(item.price)}
                          </p>
                        </div>

                        {/* Subtotal */}
                        <div className="text-right">
                          <p className="text-gray-400 text-xs">
                            Subtotal
                          </p>

                          <p className="font-semibold mt-1">
                            {formatPrice(
                              Number(item.price || 0) *
                              Number(item.quantity || 0)
                            )}
                          </p>
                        </div>
                      </div>
                    ))}

                  </div>

                  {/* Order Footer */}
                  <div className="px-5 sm:px-6 py-4 bg-[#171717] border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-5">

                    <div>
                      <p className="text-gray-500 text-xs uppercase flex items-center gap-2">
                        <CreditCard size={14} />
                        Payment Method
                      </p>

                      <p className="text-sm mt-2">
                        {order.paymentMethod ||
                          order.paymentInfo?.method ||
                          "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-gray-500 text-xs uppercase flex items-center gap-2">
                        <CircleCheck size={14} />
                        Payment Status
                      </p>

                      <p className="text-sm mt-2 text-[#c6a15b]">
                        {order.paymentInfo?.status ||
                          order.paymentStatus ||
                          "Pending"}
                      </p>
                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
};

export default MyOrders;