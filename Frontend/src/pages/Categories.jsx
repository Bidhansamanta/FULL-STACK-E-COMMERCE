
import CategoryCard from "../components/CategoryCard";

const Categories = () => {
  return (
    <section className="min-h-screen bg-[#080808] pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20">

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center mb-8 sm:mb-10">

          <span className="inline-flex items-center gap-2 text-[#D4AF62] text-xs sm:text-sm tracking-[3px] font-semibold mb-3">
            <span className="w-7 h-[1px] bg-[#D4AF62]" />
            EXPLORE OUR COLLECTION
            <span className="w-7 h-[1px] bg-[#D4AF62]" />
          </span>

          <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold">
            Shop By{" "}
            <span className="text-[#D4AF62]">Categories</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mt-3 leading-7">
            Discover our exclusive collections and find everything you need
            in one place.
          </p>

        </div>

        {/* Category Cards */}
        <CategoryCard />

      </div>
    </section>
  );
};

export default Categories;
