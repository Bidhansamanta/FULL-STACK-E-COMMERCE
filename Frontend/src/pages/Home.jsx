import { useContext } from "react";
import CategoryCard from "../components/CategoryCard";
import Slider from "../components/Slider";
import { ProductContext } from "../context/Product/ProductContext";
import ProductCard from "../components/ProductCard";
import { ClipLoader } from "react-spinners";

import { ArrowRight } from "lucide-react";
import { NavLink } from "react-router-dom";

const Home = () => {
  const { product, loading, error } = useContext(ProductContext);
  const products = Array.isArray(product) ? product : [];
  console.log(products);

  return (
    <>
      {/* Hero Slider */}
      <Slider />
      {/* Featured Categories */}
      <section className="bg-[#080808] pt-8 pb-8 px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-3 mb-8">
          <h1 className="text-white text-2xl sm:text-3xl font-bold">
            Featured <span className="text-[#D4AF62]">Categories</span>
          </h1>

          <NavLink
            to="/categories"
            className="group flex shrink-0 items-center gap-2 text-[#D4AF62] text-sm sm:text-base font-semibold hover:text-white transition-colors"
          >
            View All
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </NavLink>
        </div>

        <CategoryCard />
      </section>
      {/* Featured Products */}

      {/* Featured Products */}
      <section className="bg-[#080808] px-5 sm:px-8 lg:px-12 py-5">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-white text-2xl sm:text-3xl font-bold">
            Featured <span className="text-[#D4AF62]">Products</span>
          </h1>
        </div>

        {/* Loading */}
        {loading && (
          <div className="min-h-screen bg-[#090909] flex items-center justify-center">
            <div className="text-center">
              <ClipLoader color="#c6a15b" size={40} speedMultiplier={0.8} />

              <p className="text-gray-400 mt-4">Loading your orders...</p>
            </div>
          </div>
        )}

        {/* Error */}
        {error && <p className="text-red-500 text-center py-10">{error}</p>}

        {/* Products */}
        {!loading &&
          !error &&
          (products.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-6">
              {products.map((item) => (
                <ProductCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-10">
              No products available.
            </p>
          ))}
      </section>
    </>
  );
};

export default Home;
