import CategoryCard from "../components/CategoryCard";

const Categories = () => {
  return (
    <section className="bg-[#080808] pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 text-[#D4AF62] text-xs sm:text-sm tracking-[3px] font-semibold mb-4">
            <span className="w-8 h-[1px] bg-[#D4AF62]" />
            EXPLORE OUR COLLECTION
            <span className="w-8 h-[1px] bg-[#D4AF62]" />
          </span>

          <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold">
            Shop By <span className="text-[#D4AF62]">Categories</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mt-4 leading-7">
            Discover our exclusive collections and find everything you need in
            one place.
          </p>
        </div>

        <CategoryCard />
      </div>
    </section>
  );
};

export default Categories;
