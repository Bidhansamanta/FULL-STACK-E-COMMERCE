import { useEffect, useState } from "react";
import { ClipLoader } from "react-spinners";
import axios from "axios";

const ORDER_URL = "http://localhost:8000/api/v1/order/my-orders";

const MyOrders = () => {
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

      // ApiResponse(200, orders, message) হলে
      const orderData = res.data.data;

      setOrders(Array.isArray(orderData) ? orderData : []);
    } catch (err) {
      console.error("Fetch orders error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to fetch your orders. Please try again.",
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

    if (value === "cancelled" || value === "canceled") {
      return "bg-red-500/10 text-red-400 border-red-500/20";
    }

    if (value === "shipped") {
      return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    }

    return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090909] flex items-center justify-center">
        <div className="text-center">
          <ClipLoader color="#c6a15b" size={40} speedMultiplier={0.8} />

          <p className="text-gray-400 mt-4">Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#090909] flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-red-400 mb-5">{error}</p>
          <button
            onClick={fetchMyOrders}
            className="px-6 py-3 bg-[#c6a15b] text-black rounded-lg font-semibold hover:bg-[#d8b875]"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] text-white px-4 sm:px-8 lg:px-16 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <p className="text-[#c6a15b] uppercase tracking-[4px] text-sm mb-3">
            Your Account
          </p>

          <h1 className="text-3xl sm:text-4xl font-semibold">
            My <span className="text-[#c6a15b]">Orders</span>
          </h1>

          <p className="text-gray-400 mt-3">
            Track and manage all your purchases in one place.
          </p>
        </div>

        {/* Order Count */}
        <div className="mb-8 border border-white/10 bg-[#111] rounded-xl p-5">
          <p className="text-gray-400 text-sm">Total Orders</p>
          <h2 className="text-3xl font-semibold text-[#c6a15b] mt-1">
            {orders.length}
          </h2>
        </div>

        {/* Empty State */}
        {orders.length === 0 ? (
          <div className="border border-white/10 bg-[#111] rounded-2xl py-20 px-5 text-center">
            <div className="text-5xl mb-5">📦</div>

            <h2 className="text-xl font-semibold mb-2">No Orders Yet</h2>

            <p className="text-gray-400 mb-7">
              You haven't placed any orders yet.
            </p>

            <a
              href="/shop"
              className="inline-block bg-[#c6a15b] text-black px-7 py-3 rounded-lg font-semibold hover:bg-[#d8b875] transition"
            >
              Start Shopping
            </a>
          </div>
        ) : (
          <div className="space-y-7">
            {orders.map((order) => {
              const items = order.orderItem || order.orderItems || [];

              return (
                <div
                  key={order._id}
                  className="border border-white/10 bg-[#111] rounded-2xl overflow-hidden"
                >
                  {/* Order Header */}
                  <div className="p-5 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider">
                        Order ID
                      </p>

                      <p className="text-sm font-medium mt-1 break-all">
                        #{order._id}
                      </p>

                      <p className="text-gray-400 text-sm mt-2">
                        Ordered on {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`px-4 py-2 rounded-full text-xs border font-medium ${getStatusStyle(
                          order.orderStatus,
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
                        <div className="w-20 h-20 shrink-0 bg-[#1c1c1c] rounded-xl overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.name || item.title || "Product"}
                            className="w-full h-full object-cover"
                          />
                        </div>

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

                        <div className="text-right">
                          <p className="text-gray-400 text-xs">Subtotal</p>
                          <p className="font-semibold mt-1">
                            {formatPrice(
                              Number(item.price || 0) *
                                Number(item.quantity || 0),
                            )}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Footer */}
                  <div className="px-5 sm:px-6 py-4 bg-[#171717] border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3">
                    <div>
                      <p className="text-gray-500 text-xs uppercase">
                        Payment Method
                      </p>

                      <p className="text-sm mt-1">
                        {order.paymentMethod ||
                          order.paymentInfo?.method ||
                          "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-gray-500 text-xs uppercase">
                        Payment Status
                      </p>

                      <p className="text-sm mt-1 text-[#c6a15b]">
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
