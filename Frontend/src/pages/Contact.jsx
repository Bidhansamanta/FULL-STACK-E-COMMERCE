const Contact = () => {
  return (
    <section className="bg-white min-h-screen py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-[3px] text-blue-600 mb-3">
            Customer Support
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Get in <span className="text-blue-600">Touch</span>
          </h1>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-7">
            Have a question about your order, a product, or need assistance?
            We're here to help make your shopping experience better.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">

          {/* Left Side */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 text-white rounded-2xl p-6 sm:p-8 h-full">

              <h2 className="text-2xl font-semibold mb-3">
                Contact Information
              </h2>

              <p className="text-gray-400 leading-7 text-sm mb-10">
                Our support team is ready to assist you with orders,
                products, payments, shipping, and returns.
              </p>

              {/* Email */}
              <div className="border-b border-gray-700 pb-5 mb-5">
                <p className="text-gray-400 text-sm mb-2">Email Support</p>
                <p className="font-medium break-all">
                  support@shopzone.com
                </p>
              </div>

              {/* Phone */}
              <div className="border-b border-gray-700 pb-5 mb-5">
                <p className="text-gray-400 text-sm mb-2">Phone Number</p>
                <p className="font-medium">+91 98765 43210</p>
              </div>

              {/* Address */}
              <div className="border-b border-gray-700 pb-5 mb-5">
                <p className="text-gray-400 text-sm mb-2">Our Location</p>
                <p className="font-medium leading-6">
                  Kolkata, West Bengal, India
                </p>
              </div>

              {/* Support Hours */}
              <div>
                <p className="text-gray-400 text-sm mb-2">
                  Customer Support Hours
                </p>
                <p className="font-medium">Monday – Saturday</p>
                <p className="text-gray-300 text-sm mt-1">
                  10:00 AM – 6:00 PM
                </p>
              </div>

            </div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:col-span-3">
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 lg:p-10">

              <h2 className="text-2xl font-semibold text-gray-900">
                Send us a message
              </h2>

              <p className="text-gray-500 text-sm mt-2 mb-8">
                Fill out the form below and our team will get back to you shortly.
              </p>

              <form className="space-y-5">

                {/* Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>

                    <input
                      type="text"
                      placeholder="Your full name"
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                    />
                  </div>

                </div>

                {/* Order ID */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Order ID <span className="text-gray-400">(Optional)</span>
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your order ID"
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>

                  <select
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                  >
                    <option value="">Select a subject</option>
                    <option>Order Related</option>
                    <option>Product Information</option>
                    <option>Payment Issue</option>
                    <option>Shipping & Delivery</option>
                    <option>Return & Refund</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>

                  <textarea
                    rows="5"
                    placeholder="Tell us how we can help you..."
                    className="w-full resize-none bg-white border border-gray-300 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition duration-300"
                >
                  Send Message
                </button>

              </form>
            </div>
          </div>

        </div>

        {/* Bottom Support Message */}
        <div className="text-center mt-12">
          <p className="text-sm text-gray-500">
            Need quick assistance? Our team is always ready to help you.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Contact;