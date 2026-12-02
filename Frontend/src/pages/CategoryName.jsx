import { useContext } from "react";
import { NavLink, useParams } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import Card from "../components/Card";
import {ArrowLeft} from "lucide-react";

const CategoryName = () => {
  const { categoryName } = useParams();
  const product = useContext(ProductContext);

  const filteredProducts = product?.filter(
    (item) =>
      item.category?.toLowerCase() === categoryName?.toLocaleLowerCase(),
  );

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <NavLink
          to="/categories"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-800 hover:text-black"
        >
          <ArrowLeft size={18} />
          Back to Categories
        </NavLink>
        {/* Category Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold capitalize text-gray-900">
            {categoryName}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Explore our {categoryName} collection.
          </p>
        </div>

        {/* Product Grid */}
        {filteredProducts?.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((item) => (
              <Card key={item._id} item={item} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[250px] items-center justify-center rounded-xl bg-white p-6 text-center">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                No Products Found
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                No products available in this category.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoryName;
