import { useContext } from "react";
import {
  ArrowLeft,
  Package,
  Truck,
  ShieldCheck,
  Heart,
  ShoppingCart,
} from "lucide-react";
import { NavLink, useParams } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";

const ProductDetails = () => {
  const product = useContext(ProductContext);

  const { id } = useParams();

  const item = product?.find((curElem) => curElem._id == id);

  if (!item) {
    return <h2 className="text-center mt-10">Product Not Found</h2>;
  }

  return (
    <section className="min-h-screen bg-gray-500 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <NavLink
          to="/shop"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-800 hover:text-black"
        >
          <ArrowLeft size={18} />
          Back to Shop
        </NavLink>

        {/* Product Details */}
        <div className="grid grid-cols-1 gap-8 rounded-2xl bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-12">
          {/* Product Image */}
          <div className="flex min-h-[300px] items-center justify-center overflow-hidden rounded-xl bg-gray-100 p-6 sm:min-h-[450px] sm:p-10">
            <img
              src={item.image}
              alt={item.title}
              className="h-72 w-full object-contain sm:h-96"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            {/* Category */}
            <span className="mb-5 w-fit rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
              {item.category}
            </span>

            {/* Title and Wishlist Icon */}
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
                {item.title}
              </h1>

              <button
                type="button"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
              >
                <Heart size={22} />
              </button>
            </div>

            {/* Price */}
            <div className="mt-7">
              <p className="text-sm text-gray-500">Product Price</p>
              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                ₹{item.price}
              </h2>
            </div>

            {/* Stock */}
            <div className="mt-6 flex items-center gap-3">
              <Package size={20} className="text-gray-500" />

              <span className="text-sm font-medium text-gray-700">
                Available Stock:
              </span>

              <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-600">
                {item.stock} Items
              </span>
            </div>

            {/* Description */}
            <div className="mt-8 border-t border-gray-100 pt-7">
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                Product Description
              </h3>

              <p className="text-sm leading-7 text-gray-600 sm:text-base">
                {item.description}
              </p>
              <button
                onClick={() => onAddToCart?.(item)}
                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-3 py-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-300 hover:bg-gray-800 active:scale-[0.98]"
              >
                <ShoppingCart size={15} />
                Add to Cart
              </button>
            </div>

            {/* Additional Information */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-gray-100 pt-7 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <Truck size={23} className="text-gray-600" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-800">
                    Fast Delivery
                  </h4>
                  <p className="text-xs text-gray-500">
                    Quick shipping service
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck size={23} className="text-gray-600" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-800">
                    Quality Product
                  </h4>
                  <p className="text-xs text-gray-500">
                    Premium quality assurance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
