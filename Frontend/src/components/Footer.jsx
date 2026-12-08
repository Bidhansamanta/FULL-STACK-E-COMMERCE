import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Send,
  CreditCard,
} from "lucide-react";

import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = useState("");

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "New Arrivals", path: "/newarrivals" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const customerLinks = [
    { name: "My Account", path: "/profile" },
    { name: "My Orders", path: "/orders" },
    { name: "Wishlist", path: "/wishlist" },
    { name: "Shopping Cart", path: "/cart" },
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms & Conditions", path: "/terms" },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    console.log("Subscribed Email:", email);
    setEmail("");
  };

  return (
    <footer className="bg-[#080808] text-gray-300 border-t border-[#D4AF62]/20">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Subscribe to Our{" "}
                <span className="text-[#D4AF62]">Newsletter</span>
              </h2>

              <p className="text-gray-400 text-sm mt-3">
                Get exclusive offers, latest collections and updates.
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="w-full lg:w-[450px] flex items-center bg-[#171717] border border-white/10 rounded-full p-1.5 focus-within:border-[#D4AF62] transition"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-transparent outline-none px-4 py-2 text-sm text-white placeholder:text-gray-500"
              />

              <button
                type="submit"
                className="shrink-0 flex items-center gap-2 bg-[#D4AF62] text-black px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#c29b4e] transition"
              >
                Subscribe
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Section */}
          <div>
            <NavLink to="/" className="inline-flex items-center gap-2">
              <ShoppingBag
                size={36}
                strokeWidth={1.5}
                className="text-[#D4AF62]"
              />

              <h2 className="text-3xl font-bold text-white">
                Shop<span className="text-[#D4AF62]">ORA</span>
              </h2>
            </NavLink>

            <p className="text-gray-400 text-sm leading-7 mt-5 max-w-sm">
              Discover a world of premium shopping with ShopNexa. Explore
              quality products, exclusive collections and a seamless shopping
              experience.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-6">
              {[
                {
                  icon: FaFacebookF,
                  link: "https://facebook.com",
                },
                {
                  icon: FaInstagram,
                  link: "https://instagram.com",
                },
                {
                  icon: FaTwitter,
                  link: "https://twitter.com",
                },
                {
                  icon: FaYoutube,
                  link: "https://youtube.com",
                },
              ].map((social, index) => {
                const Icon = social.icon;

                return (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Social media"
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-gray-300 hover:bg-[#D4AF62] hover:text-black hover:border-[#D4AF62] transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#D4AF62] transition group"
                  >
                    <ArrowRight
                      size={14}
                      className="text-[#D4AF62] opacity-0 group-hover:opacity-100 transition"
                    />
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">
              Customer Service
            </h3>

            <ul className="space-y-4">
              {customerLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-[#D4AF62] transition"
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">
              Get In Touch
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-[#D4AF62] shrink-0" />

                <p className="text-sm text-gray-400 leading-6">
                  Kolkata, West Bengal, India
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={20} className="text-[#D4AF62] shrink-0" />

                <a
                  href="mailto:support@shopnexa.com"
                  className="text-sm text-gray-400 hover:text-[#D4AF62] transition break-all"
                >
                  support@shopnexa.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={20} className="text-[#D4AF62] shrink-0" />

                <p className="text-sm text-gray-400">+91 XXXXX XXXXX</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <p className="text-xs sm:text-sm text-gray-500 text-center">
              © {new Date().getFullYear()} ShopNexa. All Rights Reserved.
            </p>

            {/* Payment Methods */}
            <div className="flex items-center gap-3">
              <CreditCard size={20} className="text-[#D4AF62]" />

              <span className="text-xs text-gray-400">Secure Payment</span>

              <span className="text-white font-bold text-xs">VISA</span>

              <span className="text-white font-bold text-xs">UPI</span>

              <span className="text-white font-bold text-xs">RuPay</span>
            </div>

            <div className="flex items-center gap-5 text-xs text-gray-500">
              <NavLink
                to="/privacy-policy"
                className="hover:text-[#D4AF62] transition"
              >
                Privacy
              </NavLink>

              <NavLink to="/terms" className="hover:text-[#D4AF62] transition">
                Terms
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
