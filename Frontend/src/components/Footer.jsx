import {NavLink} from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12">

        {/* Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand Section */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              Shop<span className="text-red-600">Ora</span>
            </h2>

            <p className="text-gray-400 text-sm leading-7">
              Discover the best products at the best prices.
              Shop your favorite products with a simple and
              enjoyable shopping experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li><NavLink to="/" className="hover:text-white transition">Home</NavLink></li>
              <li><NavLink to="/shop" className="hover:text-white transition">Shop</NavLink></li>
              <li><NavLink to="/new-arrivals" className="hover:text-white transition">New Arrivals</NavLink></li>
              <li><NavLink to="/categories" className="hover:text-white transition">Categories</NavLink></li>
              <li><NavLink to="/contact" className="hover:text-white transition">Contact Us</NavLink></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">FAQs</a></li>
              <li><a href="#" className="hover:text-white transition">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Return Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>Email: support@shopzone.com</li>
              <li>Phone: +91 98765 43210</li>
              <li>Location: Kolkata, India</li>
            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-sm text-gray-400 text-center">
            © {new Date().getFullYear()} ShopZone. All rights reserved.
          </p>

          <p className="text-sm text-gray-400 text-center">
            Designed for a better shopping experience.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;