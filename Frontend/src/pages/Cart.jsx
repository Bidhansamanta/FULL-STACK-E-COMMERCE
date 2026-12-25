import { useContext } from "react";
import { CartContext } from "../context/Cart/CartContext";

import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  ShoppingCart,
  Package,
  UserRound,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const Cart = () => {
  const { cartItems, setCartItems } = useContext(CartContext);

  // Increase Quantity
  const increaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === id && item.quantity < item.stock
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  };

  // Decrease Quantity
  const decreaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      ),
    );
  };

  // Remove Product
  const removeProduct = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item._id !== id));
  };

  // Total Items
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  // Total Price
  const totalPrice = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-[#080808] px-3 py-8 sm:px-8 sm:py-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Top Navigation */}
        <div className="flex items-center justify-between gap-3 mb-8">
          <NavLink
            to="/shop"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#D4AF62]/40 text-[#D4AF62] text-xs sm:text-sm font-medium hover:bg-[#D4AF62] hover:text-black transition duration-300 group"
          >
            <ArrowRight
              size={16}
              className="rotate-180 group-hover:-translate-x-1 transition"
            />
            Back to Shop
          </NavLink>

          <NavLink
            to="/profile"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#D4AF62]/10 border border-[#D4AF62]/30 text-[#D4AF62] text-xs sm:text-sm font-medium hover:bg-[#D4AF62] hover:text-black transition duration-300"
          >
            <UserRound size={16} />
            My Account
          </NavLink>
        </div>

        {/* Page Heading */}
        <div className="mb-8 border-b border-white/10 pb-6 sm:mb-10">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D4AF62] sm:text-xs">
            Your Shopping Experience
          </p>

          <h1 className="text-2xl font-bold text-white sm:text-4xl">
            Shopping <span className="text-[#D4AF62]">Cart</span>
          </h1>

          <p className="mt-2 text-xs text-gray-400 sm:text-sm">
            Review your selected products before checkout.
          </p>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-[#D4AF62]/20 bg-[#111111] px-4 text-center sm:min-h-[450px]">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#D4AF62]/30 bg-[#D4AF62]/10 sm:h-24 sm:w-24">
              <ShoppingBag size={38} className="text-[#D4AF62]" />
            </div>

            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Your Cart is Empty
            </h2>

            <p className="mt-3 max-w-sm text-xs leading-6 text-gray-400 sm:text-sm">
              Looks like you haven't added anything to your cart yet. Explore
              our collection and find something you love.
            </p>

            <NavLink
              to="/shop"
              className="mt-7 flex items-center gap-2 rounded-lg bg-[#D4AF62] px-6 py-3 text-xs font-semibold text-black transition hover:bg-[#e5c47d] sm:text-sm"
            >
              <ShoppingBag size={17} />
              Continue Shopping
              <ArrowRight size={17} />
            </NavLink>
          </div>
        ) : (
          /* Cart Content */
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8">
            {/* Cart Products */}
            <div className="space-y-4 lg:col-span-2">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-base font-semibold text-white sm:text-lg">
                  Cart Items
                </h2>

                <span className="rounded-full border border-[#D4AF62]/30 bg-[#D4AF62]/10 px-3 py-1 text-[10px] text-[#D4AF62] sm:text-xs">
                  {totalItems} Items
                </span>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="group flex flex-row items-center gap-3 rounded-xl border border-white/10 bg-[#111111] p-3 transition duration-300 hover:border-[#D4AF62]/40 sm:gap-5 sm:p-4"
                >
                  {/* Product Image */}
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-[#181818] p-2 sm:h-28 sm:w-28">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="min-w-0 flex-1">
                    <p className="mb-1 text-[9px] font-semibold uppercase tracking-widest text-[#D4AF62] sm:mb-2 sm:text-[10px]">
                      {item.category}
                    </p>

                    <h3 className="line-clamp-2 text-xs font-semibold text-white transition group-hover:text-[#D4AF62] sm:text-base">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs font-semibold text-[#D4AF62] sm:mt-2 sm:text-sm">
                      ₹{Number(item.price).toFixed(2)}
                    </p>

                    <p className="mt-1 text-[9px] text-gray-500 sm:text-xs">
                      Subtotal: ₹
                      {(Number(item.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex shrink-0 flex-col items-end gap-3">
                    <div className="flex items-center overflow-hidden rounded-lg border border-white/10 bg-[#080808]">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(item._id)}
                        disabled={item.quantity <= 1}
                        className="p-1.5 text-gray-400 transition hover:bg-[#D4AF62] hover:text-black disabled:cursor-not-allowed disabled:opacity-30 sm:p-2.5"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>

                      <span className="min-w-7 text-center text-xs font-semibold text-white sm:min-w-10 sm:text-sm">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => increaseQuantity(item._id)}
                        disabled={
                          item.stock != null && item.quantity >= item.stock
                        }
                        className="p-1.5 text-gray-400 transition hover:bg-[#D4AF62] hover:text-black disabled:cursor-not-allowed disabled:opacity-30 sm:p-2.5"
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeProduct(item._id)}
                      className="flex items-center gap-1 text-[9px] text-red-400 transition hover:text-red-300 sm:gap-1.5 sm:text-xs"
                    >
                      <Trash2 size={13} />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="w-full lg:sticky lg:top-24">
              <div className="rounded-xl border border-[#D4AF62]/30 bg-[#111111] p-4 sm:p-6">
                <div className="mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
                  <ShoppingCart size={20} className="text-[#D4AF62]" />

                  <h2 className="text-base font-semibold text-white sm:text-lg">
                    Order Summary
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-gray-400">Total Items</span>

                    <span className="font-medium text-white">{totalItems}</span>
                  </div>

                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-gray-400">Subtotal</span>

                    <span className="font-medium text-white">
                      ₹{totalPrice.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-gray-400">Shipping</span>

                    <span className="font-medium text-green-500">Free</span>
                  </div>

                  <div className="flex justify-between gap-2 text-xs sm:text-sm">
                    <span className="text-gray-400">Tax</span>

                    <span className="text-right text-gray-400">
                      Calculated at checkout
                    </span>
                  </div>
                </div>

                <div className="my-5 border-t border-dashed border-white/20 sm:my-6" />

                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white sm:text-base">
                    Total Price
                  </span>

                  <span className="text-xl font-bold text-[#D4AF62] sm:text-2xl">
                    ₹{totalPrice.toFixed(2)}
                  </span>
                </div>

                <NavLink
                  to="/checkout"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF62] px-4 py-3 text-xs font-bold text-black transition duration-300 hover:bg-[#e5c47d] sm:mt-7 sm:py-3.5 sm:text-sm"
                >
                  Proceed to Checkout
                  <ArrowRight size={17} />
                </NavLink>

                <NavLink
                  to="/shop"
                  className="mt-4 flex w-full items-center justify-center gap-2 text-xs text-gray-400 transition hover:text-[#D4AF62] sm:text-sm"
                >
                  <Package size={16} />
                  Continue Shopping
                </NavLink>

                <div className="mt-5 border-t border-white/10 pt-5 text-center">
                  <p className="text-[10px] text-gray-500 sm:text-xs">
                    Thank you for shopping with ShopORA.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
