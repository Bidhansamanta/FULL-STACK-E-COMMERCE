import { useContext } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../context/Product/ProductContext";
import ProductCard from "../components/ProductCard";

const CategoryDetails = () => {
  const { categoryName } = useParams();
  const { product = [] } = useContext(ProductContext);

  const filteredProducts = product.filter(
    (item) => item.category?.toLowerCase() === categoryName?.toLowerCase(),
  );

  return (
    <section className="min-h-screen bg-[#080808] pt-10 pb-16 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-10">
          <p className="text-[#D4AF62] text-sm tracking-[3px] mb-3">
            EXPLORE COLLECTION
          </p>

          <h1 className="text-white text-3xl sm:text-4xl font-bold">
            {categoryName}
          </h1>

          <p className="text-gray-400 mt-3">
            Explore our exclusive collection.
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((item) => (
              <ProductCard key={item._id} item={item} />
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-20">
            No products found in this category.
          </p>
        )}
      </div>
    </section>
  );
};

export default CategoryDetails;
