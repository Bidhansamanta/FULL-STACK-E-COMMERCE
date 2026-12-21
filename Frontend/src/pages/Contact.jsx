const Contact = () => {
  return (
    <section className="min-h-screen bg-[#080808] text-white px-5 py-16 sm:px-10 lg:px-20">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="text-[#D4AF62] uppercase tracking-[5px] text-sm mb-3">
          Get In Touch
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold">
          Contact <span className="text-[#D4AF62]">Us</span>
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto mt-5 leading-7">
          Have a question or need assistance? We'd love to hear from you. Get in
          touch with our team.
        </p>
      </div>

      {/* Contact Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div>
          <p className="text-[#D4AF62] uppercase tracking-widest text-sm mb-3">
            Contact Information
          </p>

          <h2 className="text-2xl sm:text-3xl font-semibold mb-6">
            Let's Start a <span className="text-[#D4AF62]">Conversation</span>
          </h2>

          <p className="text-gray-400 leading-8 mb-10">
            Whether you have questions about our products, orders, or services,
            our team is here to help you.
          </p>

          <div className="space-y-7">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center border border-[#D4AF62]/40 rounded-lg text-[#D4AF62]">
                <span className="text-xl">✉</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Email Address</h3>
                <p className="text-gray-400">support@shopora.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center border border-[#D4AF62]/40 rounded-lg text-[#D4AF62]">
                <span className="text-xl">☎</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Phone Number</h3>
                <p className="text-gray-400">+91 95641 54851</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center border border-[#D4AF62]/40 rounded-lg text-[#D4AF62]">
                <span className="text-xl">⌖</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Our Location</h3>
                <p className="text-gray-400">Kolkata, West Bengal, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form UI */}
        <div className="border border-[#D4AF62]/20 rounded-lg p-6 sm:p-8 bg-[#101010]">
          <h2 className="text-2xl font-semibold mb-2">
            Send Us a <span className="text-[#D4AF62]">Message</span>
          </h2>

          <p className="text-gray-400 text-sm mb-8">
            Fill out the form below and we'll get back to you.
          </p>

          <form className="space-y-5">
            <div>
              <label className="block text-sm mb-2">Full Name</label>
              <input
                type="text"
                name="userName"
                placeholder="Enter your full name"
                className="w-full bg-[#080808] border border-white/10 rounded-md px-4 py-3 outline-none focus:border-[#D4AF62] transition"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-[#080808] border border-white/10 rounded-md px-4 py-3 outline-none focus:border-[#D4AF62] transition"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Subject</label>
              <input
                type="text"
                placeholder="Enter message subject"
                className="w-full bg-[#080808] border border-white/10 rounded-md px-4 py-3 outline-none focus:border-[#D4AF62] transition"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message here..."
                className="w-full bg-[#080808] border border-white/10 rounded-md px-4 py-3 outline-none focus:border-[#D4AF62] transition resize-none"
              />
            </div>

            <button
              type="button"
              className="w-full bg-[#D4AF62] text-black font-semibold py-3 rounded-md hover:bg-[#c49b4d] transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
