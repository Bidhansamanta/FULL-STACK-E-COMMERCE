import { NavLink } from "react-router-dom";
import {
  Globe,
  Camera,
  MessageCircle,
  PlayCircle,
  Send,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-gray-300">
      <div className="max-w-[1500px] mx-auto px-5 md:px-10 py-14">
        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Information */}
          <div>
            <NavLink
              to="/"
              className="text-3xl font-bold tracking-tight text-white"
            >
              SHOPORA
            </NavLink>

            <p className="text-sm text-gray-400 leading-7 mt-5 max-w-xs">
              Discover the latest fashion trends and upgrade your style with our
              exclusive collection. Quality fashion made for everyone.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-4 mt-6">
              <NavLink
                to="/"
                aria-label="Facebook"
                className="hover:text-white transition"
              >
                <Globe size={19} />
              </NavLink>

              <NavLink
                to="/"
                aria-label="Instagram"
                className="hover:text-white transition"
              >
                <Camera size={19} />
              </NavLink>

              <NavLink
                to="/"
                aria-label="Twitter"
                className="hover:text-white transition"
              >
                <MessageCircle size={19} />
              </NavLink>

              <NavLink
                to="/"
                aria-label="YouTube"
                className="hover:text-white transition"
              >
                <PlayCircle size={19} />
              </NavLink>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-4 text-sm">
              <li>
                <NavLink to="/" className="hover:text-white transition">
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/shop" className="hover:text-white transition">
                  Shop
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/newarrivals"
                  className="hover:text-white transition"
                >
                  New Arrivals
                </NavLink>
              </li>

              <li>
                <NavLink to="/about" className="hover:text-white transition">
                  About Us
                </NavLink>
              </li>

              <li>
                <NavLink to="/wishlist" className="hover:text-white transition">
                  Wishlist
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">
              Customer Service
            </h3>

            <ul className="flex flex-col gap-4 text-sm">
              <li>
                <NavLink to="/contact" className="hover:text-white transition">
                  Contact Us
                </NavLink>
              </li>

              <li>
                <NavLink to="/faq" className="hover:text-white transition">
                  FAQs
                </NavLink>
              </li>

              <li>
                <NavLink to="/shipping" className="hover:text-white transition">
                  Shipping Information
                </NavLink>
              </li>

              <li>
                <NavLink to="/returns" className="hover:text-white transition">
                  Returns & Refunds
                </NavLink>
              </li>

              <li>
                <NavLink to="/privacy" className="hover:text-white transition">
                  Privacy Policy
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">
              Subscribe to Newsletter
            </h3>

            <p className="text-sm text-gray-400 leading-6 mb-5">
              Subscribe to get updates about new collections, exclusive offers
              and special discounts.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center border border-gray-700 rounded-full p-1.5"
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full bg-transparent outline-none px-3 text-sm text-white placeholder:text-gray-500"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-white text-black p-3 rounded-full hover:bg-gray-200 transition shrink-0"
              >
                <Send size={17} />
              </button>
            </form>

            {/* Contact Details */}
            <div className="mt-6 flex flex-col gap-3 text-sm text-gray-400">
              <p className="flex items-center gap-3">
                <Mail size={16} />
                support@shopora.com
              </p>

              <p className="flex items-center gap-3">
                <Phone size={16} />
                +91 98765 43210
              </p>

              <p className="flex items-center gap-3">
                <MapPin size={16} />
                Kolkata, West Bengal
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 mt-12 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 text-center">
            © {new Date().getFullYear()} SHOPORA. All rights reserved.
          </p>

          <div className="flex items-center gap-5 text-xs text-gray-500">
            <NavLink to="/privacy" className="hover:text-white transition">
              Privacy Policy
            </NavLink>

            <NavLink to="/terms" className="hover:text-white transition">
              Terms & Conditions
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
