import { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Truck,
  ShieldCheck,
  ShoppingBag,
  Package,
  Pencil,
  Check,
  LockKeyhole,
  X,
  ArrowRight,
} from "lucide-react";

import { CartContext } from "../context/Cart/CartContext";

const CheckOut = () => {
  const navigate = useNavigate();
  const { cartItems, setCartItems } = useContext(CartContext);

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  // Load previously saved address
  const [formData, setFormData] = useState(() => {
    const savedAddress = localStorage.getItem("shippingAddress");

    if (savedAddress) {
      try {
        return JSON.parse(savedAddress);
      } catch {
        localStorage.removeItem("shippingAddress");
      }
    }

    return {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      country: "",
      pinCode: "",
    };
  });

  const [isAddressSaved, setIsAddressSaved] = useState(() => {
    return Boolean(localStorage.getItem("shippingAddress"));
  });

  const [isEditingAddress, setIsEditingAddress] = useState(() => {
    return !localStorage.getItem("shippingAddress");
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shippingCharge = subtotal >= 2000 ? 0 : 99;
  const total = subtotal + shippingCharge;

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save address
  const handleSaveAddress = () => {
    localStorage.setItem("shippingAddress", JSON.stringify(formData));

    setIsAddressSaved(true);
    setIsEditingAddress(false);

    alert("Address saved successfully!");
  };

  // Edit saved address
  const handleEditAddress = () => {
    setIsEditingAddress(true);
  };

  // Place order
  const ORDER_URL = "http://localhost:8000/api/v1/order/create-order";

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!cartItems.length) {
      alert("Your cart is empty");
      return;
    }

    if (!isAddressSaved || isEditingAddress) {
      alert("Please save your shipping address first.");
      return;
    }

    try {
      const orderData = {
        shippingInfo: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          country: formData.country,
          pinCode: formData.pinCode,
          phoneNumber: formData.phone,
        },

        orderItem: cartItems.map((item) => ({
          name: item.title,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          product: item._id,
        })),

        // paymentInfo: {
        //   id: "COD",
        //   status: "Pending",
        //   itemPrice: subtotal,
        //   taxPrice: 0,
        //   shippingPrice: shippingCharge,
        //   totolPrice: total,
        // },
      };

      const res = await axios.post(ORDER_URL, orderData, {
        withCredentials: true,
      });

      if (res.status === 201) {
        const orderId = res.data.data.orderId;

        setCartItems([]);

        navigate(`/order-success/${orderId}`);
      }
    } catch (error) {
      console.log(error.res?.data || error.message);

      if (error.response?.status === 401 || error.response?.status === 403) {
        setShowLoginPopup(true);
      } else {
        console.error("Order Failed:", error.message);
      }
    }
  };

  // Empty cart
  if (!cartItems.length) {
    return (
      <div className="min-h-screen bg-[#080808] text-white flex flex-col items-center justify-center px-4">
        <ShoppingBag size={55} className="text-[#D4AF62] mb-5" />

        <h2 className="text-2xl font-semibold mb-2">Your Cart is Empty</h2>

        <p className="text-gray-500 mb-6 text-center">
          Add some products before proceeding to checkout.
        </p>

        <NavLink
          to="/shop"
          className="bg-[#D4AF62] text-black px-7 py-3 rounded-lg font-semibold"
        >
          Continue Shopping
        </NavLink>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-white px-4 sm:px-6 lg:px-10 py-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <NavLink
            to="/cart"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-[#D4AF62] transition mb-5"
          >
            <ArrowLeft size={18} />
            Back to Cart
          </NavLink>

          <h1 className="text-3xl sm:text-4xl font-bold">Checkout</h1>

          <p className="text-gray-500 mt-2">
            Complete your details to place your order.
          </p>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Section */}
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping Information */}
              <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#D4AF62]/10 p-3 rounded-lg">
                      <MapPin className="text-[#D4AF62]" />
                    </div>

                    <div>
                      <h2 className="text-xl font-semibold">
                        Shipping Information
                      </h2>

                      <p className="text-sm text-gray-500">
                        {isAddressSaved
                          ? "Your saved delivery address"
                          : "Enter your delivery details"}
                      </p>
                    </div>
                  </div>

                  {/* Change Address Button */}
                  {isAddressSaved && !isEditingAddress && (
                    <button
                      type="button"
                      onClick={handleEditAddress}
                      className="flex items-center gap-2 text-sm text-[#D4AF62] hover:text-white transition"
                    >
                      <Pencil size={15} />
                      Change Address
                    </button>
                  )}
                </div>

                {/* Saved Address View */}
                {isAddressSaved && !isEditingAddress ? (
                  <div className="bg-[#080808] border border-white/10 rounded-xl p-5">
                    <div className="flex items-center gap-2 text-green-500 mb-4">
                      <Check size={18} />
                      <span className="text-sm font-medium">Saved Address</span>
                    </div>

                    <h3 className="font-semibold text-lg">
                      {formData.fullName}
                    </h3>

                    <p className="text-gray-400 text-sm mt-2">
                      {formData.email}
                    </p>

                    <p className="text-gray-400 text-sm mt-1">
                      {formData.phone}
                    </p>

                    <p className="text-gray-400 text-sm mt-3 leading-6">
                      {formData.address}, {formData.city}, {formData.state},{" "}
                      {formData.country} - {formData.pinCode}
                    </p>
                  </div>
                ) : (
                  /* Address Form */
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      {
                        label: "Full Name",
                        name: "fullName",
                        type: "text",
                        placeholder: "Enter your full name",
                      },
                      {
                        label: "Email Address",
                        name: "email",
                        type: "email",
                        placeholder: "Enter your email",
                      },
                      {
                        label: "Phone Number",
                        name: "phone",
                        type: "tel",
                        placeholder: "Enter phone number",
                      },
                      {
                        label: "PIN Code",
                        name: "pinCode",
                        type: "text",
                        placeholder: "Enter PIN code",
                      },
                      {
                        label: "City",
                        name: "city",
                        type: "text",
                        placeholder: "Enter city",
                      },
                      {
                        label: "State",
                        name: "state",
                        type: "text",
                        placeholder: "Enter state",
                      },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block text-sm text-gray-400 mb-2">
                          {field.label}
                        </label>

                        <input
                          type={field.type}
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleChange}
                          placeholder={field.placeholder}
                          required
                          className="w-full bg-[#080808] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-[#D4AF62] transition placeholder:text-gray-600"
                        />
                      </div>
                    ))}

                    {/* Country Selection */}
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">
                        Country
                      </label>

                      <select
                        name="country"
                        value={formData.country || ""}
                        onChange={handleChange}
                        required
                        className="w-full bg-[#080808] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-[#D4AF62] transition"
                      >
                        <option value="" className="bg-[#111111]">
                          Select Country
                        </option>

                        <option value="India" className="bg-[#111111]">
                          India
                        </option>

                        <option value="United States" className="bg-[#111111]">
                          United States
                        </option>

                        <option value="United Kingdom" className="bg-[#111111]">
                          United Kingdom
                        </option>

                        <option value="Canada" className="bg-[#111111]">
                          Canada
                        </option>

                        <option value="Australia" className="bg-[#111111]">
                          Australia
                        </option>

                        <option value="Germany" className="bg-[#111111]">
                          Germany
                        </option>

                        <option value="France" className="bg-[#111111]">
                          France
                        </option>

                        <option value="Japan" className="bg-[#111111]">
                          Japan
                        </option>

                        <option value="Bangladesh" className="bg-[#111111]">
                          Bangladesh
                        </option>

                        <option value="Nepal" className="bg-[#111111]">
                          Nepal
                        </option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm text-gray-400 mb-2">
                        Full Address
                      </label>

                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="House no, street, area, landmark..."
                        rows={4}
                        required
                        className="w-full bg-[#080808] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-[#D4AF62] transition resize-none placeholder:text-gray-600"
                      />
                    </div>

                    {/* Save Address Button */}
                    <div className="sm:col-span-2 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleSaveAddress}
                        className="flex items-center justify-center gap-2 bg-[#D4AF62] hover:bg-[#c49b4d] text-black px-6 py-3 rounded-lg font-semibold transition"
                      >
                        <Check size={18} />
                        Save Address
                      </button>

                      {isAddressSaved && (
                        <button
                          type="button"
                          onClick={() => {
                            const savedAddress =
                              localStorage.getItem("shippingAddress");

                            if (savedAddress) {
                              setFormData(JSON.parse(savedAddress));
                            }

                            setIsEditingAddress(false);
                          }}
                          className="border border-white/20 hover:border-white/50 px-6 py-3 rounded-lg text-gray-300 transition"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 sm:p-7">
                <div className="flex items-center gap-3 mb-7">
                  <div className="bg-[#D4AF62]/10 p-3 rounded-lg">
                    <CreditCard className="text-[#D4AF62]" />
                  </div>

                  <div>
                    <h2 className="text-xl font-semibold">Payment Method</h2>

                    <p className="text-sm text-gray-500">
                      Choose your preferred payment option
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* COD */}
                  <label
                    className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition ${
                      paymentMethod === "cod"
                        ? "border-[#D4AF62] bg-[#D4AF62]/5"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="accent-[#D4AF62]"
                    />

                    <Truck className="text-[#D4AF62]" />

                    <div>
                      <h3 className="font-medium">Cash on Delivery</h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Pay when your order arrives
                      </p>
                    </div>
                  </label>

                  {/* UPI */}
                  <label
                    className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition ${
                      paymentMethod === "upi"
                        ? "border-[#D4AF62] bg-[#D4AF62]/5"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={paymentMethod === "upi"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="accent-[#D4AF62]"
                    />

                    <CreditCard className="text-[#D4AF62]" />

                    <div>
                      <h3 className="font-medium">UPI Payment</h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Google Pay, PhonePe, Paytm
                      </p>
                    </div>
                  </label>

                  {/* Card */}
                  <label
                    className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition ${
                      paymentMethod === "card"
                        ? "border-[#D4AF62] bg-[#D4AF62]/5"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="accent-[#D4AF62]"
                    />

                    <CreditCard className="text-[#D4AF62]" />

                    <div>
                      <h3 className="font-medium">Credit / Debit Card</h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Pay securely using your card
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Section - Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 sm:p-6 sticky top-24">
                <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

                <div className="space-y-5 max-h-80 overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div key={item._id} className="flex gap-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded-lg bg-[#080808]"
                      />

                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium line-clamp-1">
                          {item.title}
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                          Qty: {item.quantity}
                        </p>

                        <p className="text-[#D4AF62] text-sm mt-1">
                          ₹
                          {(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 my-6" />

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>

                  <div className="flex justify-between text-gray-400">
                    <span>Shipping Charge</span>

                    <span
                      className={shippingCharge === 0 ? "text-green-500" : ""}
                    >
                      {shippingCharge === 0 ? "FREE" : `₹${shippingCharge}`}
                    </span>
                  </div>

                  <div className="border-t border-white/10 pt-4 flex justify-between text-lg font-semibold">
                    <span>Total</span>

                    <span className="text-[#D4AF62]">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!isAddressSaved || isEditingAddress}
                  className="w-full mt-7 bg-[#D4AF62] hover:bg-[#c49b4d] disabled:opacity-40 disabled:cursor-not-allowed text-black font-semibold py-4 rounded-xl transition flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={19} />
                  Place Order
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-5">
                  <ShieldCheck size={16} className="text-[#D4AF62]" />
                  Secure Checkout
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-3">
                  <Package size={16} />
                  Free shipping on orders above ₹2,000
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Login Required Popup */}
      {showLoginPopup && (
        <div
          onClick={() => setShowLoginPopup(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#D4AF62]/20 bg-[#111111] p-7 sm:p-9 shadow-2xl shadow-black/50"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setShowLoginPopup(false)}
              className="absolute right-4 top-4 rounded-lg p-2 text-gray-500 hover:bg-white/5 hover:text-white transition"
            >
              <X size={20} />
            </button>

            {/* Icon */}
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#D4AF62]/20 bg-[#D4AF62]/10">
              <LockKeyhole size={34} className="text-[#D4AF62]" />
            </div>

            {/* Content */}
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white">
                Login <span className="text-[#D4AF62]">Required</span>
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                You need to sign in to your ShopORA account before placing an
                order. Login to continue with your purchase.
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setShowLoginPopup(false);
                  navigate("/login");
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF62] py-3.5 font-semibold text-black transition hover:bg-[#c49b4d]"
              >
                Login Now
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                onClick={() => setShowLoginPopup(false)}
                className="w-full rounded-xl border border-white/10 py-3.5 font-medium text-gray-400 transition hover:border-white/30 hover:text-white"
              >
                Continue Shopping
              </button>
            </div>

            {/* Footer */}
            <p className="mt-6 text-center text-xs text-gray-600">
              Secure shopping experience with ShopORA.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckOut;
