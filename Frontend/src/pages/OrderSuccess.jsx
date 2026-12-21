import { useParams, NavLink } from "react-router-dom";

const OrderSuccess = () => {
  const { orderId } = useParams();

  return (
    <div className="min-h-screen bg-[#090909] flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-[#111] border border-white/10 rounded-2xl p-8 text-center">
        <div className="text-6xl text-green-400 mb-5">✓</div>

        <h1 className="text-3xl font-semibold text-white mb-3">
          Order Confirmed!
        </h1>

        <p className="text-gray-400 mb-6">
          Thank you for shopping with ShopORA. Your order has been placed
          successfully.
        </p>

        <div className="bg-[#1a1a1a] p-4 rounded-lg mb-7">
          <p className="text-gray-400 text-sm mb-2">Order ID</p>
          <p className="text-[#c6a15b] break-all">{orderId}</p>
        </div>

        <div className="flex flex-col gap-3">
          <NavLink
            to="/my-order"
            className="bg-[#c6a15b] text-black py-3 rounded-lg font-semibold"
          >
            View My Orders
          </NavLink>

          <NavLink
            to="/shop"
            className="border border-white/20 text-white py-3 rounded-lg"
          >
            Continue Shopping
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
