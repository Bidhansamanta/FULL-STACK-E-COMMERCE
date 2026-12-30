import { useEffect, useState } from "react";
import axios from "axios";
import { ClipLoader } from "react-spinners";

const ORDER_URL = `${import.meta.env.VITE_API_URL}/api/v1/order/all-orders`;

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAllOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(ORDER_URL, {
        withCredentials: true,
      });

      setOrders(Array.isArray(res.data.data) ? res.data.data : []);
    } catch (err) {
      console.error("Fetch orders error:", err);
      setError(err.response?.data?.message || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(price || 0);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090909] flex items-center justify-center">
        <ClipLoader color="#c6a15b" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#090909] flex flex-col items-center justify-center gap-4">
        <p className="text-red-400">{error}</p>

        <button
          onClick={fetchAllOrders}
          className="bg-[#c6a15b] text-black px-5 py-2 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-[#c6a15b] text-sm tracking-[3px] uppercase">
            Admin Dashboard
          </p>

          <h1 className="text-3xl font-semibold mt-2">All Orders</h1>

          <p className="text-gray-400 mt-2">
            Manage and monitor all customer orders.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
          <div className="bg-[#151515] border border-white/10 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Total Orders</p>
            <h2 className="text-3xl font-semibold text-[#c6a15b] mt-2">
              {orders.length}
            </h2>
          </div>

          <div className="bg-[#151515] border border-white/10 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Total Order Value</p>
            <h2 className="text-3xl font-semibold text-[#c6a15b] mt-2">
              {formatPrice(
                orders.reduce(
                  (total, order) =>
                    total +
                    (order.orderItem || []).reduce(
                      (sum, item) =>
                        sum +
                        Number(item.price || 0) * Number(item.quantity || 0),
                      0,
                    ),
                  0,
                ),
              )}
            </h2>
          </div>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="bg-[#151515] border border-white/10 rounded-xl p-12 text-center">
            <h2 className="text-xl font-semibold">No Orders Found</h2>
            <p className="text-gray-400 mt-2">
              Customer orders will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const items = order.orderItem || [];

              const totalPrice = items.reduce(
                (total, item) =>
                  total + Number(item.price || 0) * Number(item.quantity || 0),
                0,
              );

              return (
                <div
                  key={order._id}
                  className="bg-[#151515] border border-white/10 rounded-xl overflow-hidden"
                >
                  {/* Order Header */}
                  <div className="p-5 border-b border-white/10 flex flex-col md:flex-row md:justify-between gap-4">
                    <div>
                      <p className="text-gray-500 text-xs uppercase">
                        Order ID
                      </p>

                      <p className="text-sm mt-1 break-all">#{order._id}</p>

                      <p className="text-gray-400 text-sm mt-2">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div className="md:text-right">
                      <p className="text-gray-500 text-xs uppercase">
                        Total Amount
                      </p>

                      <p className="text-xl text-[#c6a15b] font-semibold mt-1">
                        {formatPrice(totalPrice)}
                      </p>

                      <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                        Not Updated
                      </span>
                    </div>
                  </div>

                  {/* Customer Information */}
                  <div className="p-5 border-b border-white/10">
                    <h3 className="text-sm text-[#c6a15b] font-semibold mb-3">
                      Customer Information
                    </h3>

                    <p className="text-white">
                      {order.user?.userName || "Unknown Customer"}
                    </p>

                    <p className="text-gray-400 text-sm mt-1">
                      {order.user?.email || "Email unavailable"}
                    </p>
                  </div>

                  {/* Products */}
                  <div className="p-5 border-b border-white/10">
                    <h3 className="text-sm text-[#c6a15b] font-semibold mb-4">
                      Ordered Products ({items.length})
                    </h3>

                    <div className="space-y-4">
                      {items.map((item, index) => (
                        <div
                          key={item._id || index}
                          className="flex items-center gap-4"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-lg object-cover bg-[#222]"
                          />

                          <div className="flex-1 min-w-0">
                            <p className="text-white font-medium">
                              {item.name}
                            </p>

                            <p className="text-gray-400 text-sm mt-1">
                              Qty: {item.quantity}
                            </p>
                          </div>

                          <p className="text-[#c6a15b] font-medium">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping Information */}
                  <div className="p-5">
                    <h3 className="text-sm text-[#c6a15b] font-semibold mb-3">
                      Shipping Information
                    </h3>

                    <p className="text-gray-300 text-sm">
                      {order.shippingInfo?.address}, {order.shippingInfo?.city},{" "}
                      {order.shippingInfo?.state}, {order.shippingInfo?.country}
                    </p>

                    <p className="text-gray-400 text-sm mt-2">
                      PIN: {order.shippingInfo?.pinCode}
                    </p>

                    <p className="text-gray-400 text-sm mt-1">
                      Phone: {order.shippingInfo?.phoneNumber}
                    </p>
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

export default Orders;
