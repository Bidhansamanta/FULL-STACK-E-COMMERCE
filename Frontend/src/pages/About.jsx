
const About = () => {
  return (
    <section className="bg-[#080808] text-white min-h-screen px-5 py-16 sm:px-10 lg:px-20">

      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-[#D4AF62] uppercase tracking-[5px] text-sm mb-3">
          About ShopOra
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold">
          Redefining <span className="text-[#D4AF62]">Luxury</span>
          <br />
          Shopping Experience
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto mt-5 leading-7">
          Discover a world where quality meets elegance. ShopNexa brings
          premium products and exceptional shopping experiences together.
        </p>
      </div>

      {/* About Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">

        <div className="overflow-hidden rounded-lg">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200"
            alt="ShopNexa Store"
            className="w-full h-[300px] sm:h-[450px] object-cover"
          />
        </div>

        <div>
          <p className="text-[#D4AF62] uppercase tracking-widest text-sm mb-3">
            Our Story
          </p>

          <h2 className="text-2xl sm:text-4xl font-semibold mb-6">
            More Than Just <span className="text-[#D4AF62]">Shopping</span>
          </h2>

          <p className="text-gray-400 leading-8 mb-5">
            At ShopNexa, we believe shopping should be more than just
            purchasing products. It should be an experience built around
            quality, trust, and style.
          </p>

          <p className="text-gray-400 leading-8">
            Our mission is to bring carefully selected products to customers
            who appreciate premium quality, modern design, and exceptional
            value.
          </p>
        </div>
      </div>

      {/* Our Values */}
      <div className="max-w-7xl mx-auto mt-20">
        <div className="text-center mb-10">
          <p className="text-[#D4AF62] uppercase tracking-widest text-sm mb-3">
            What Makes Us Different
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Our Core <span className="text-[#D4AF62]">Values</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              title: "Premium Quality",
              description: "We focus on quality products that meet high standards."
            },
            {
              title: "Customer First",
              description: "Your satisfaction and trust are always our priority."
            },
            {
              title: "Modern Lifestyle",
              description: "Explore products designed for your everyday lifestyle."
            }
          ].map((item, index) => (
            <div
              key={index}
              className="border border-[#D4AF62]/20 p-8 text-center rounded-lg hover:border-[#D4AF62] transition duration-300"
            >
              <h3 className="text-xl font-semibold text-[#D4AF62] mb-4">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-7">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default About;