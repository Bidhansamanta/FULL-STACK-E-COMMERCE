import { useContext } from "react";
import { useParams, NavLink, useNavigate } from "react-router-dom";
import { ProductContext } from "../context/Product/ProductContext";
import {
  ShoppingBag,
  Heart,
  Star,
  Package,
  ArrowLeft,
  Zap,
} from "lucide-react";
import { CartContext } from "../context/Cart/CartContext";
import { WishlistContext } from "../context/Wishlist/WishlistContext";

const ProductDetails = () => {
  const { id } = useParams();   
  const navigate = useNavigate();

  // Product Context
  const { product } = useContext(ProductContext);

  // Cart Context
  const { addToCart } = useContext(CartContext);

  // Wishlist Context
  const { wishlistItems, addWishList, removeWishList } =
    useContext(WishlistContext);

  // Find Product
  const item = product?.find((curElem) => curElem._id === id);

  // Product Not Found
  if (!item) {
    return (
      <div className="min-h-screen bg-[#080808] flex flex-col items-center justify-center text-white">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>

        <NavLink to="/shop" className="text-[#D4AF62]">
          Back to Shop
        </NavLink>
      </div>
    );
  }

  const { title, image, description, category, price, stock, rating } = item;

  // Add to Cart Handler
  const handleAddToCart = () => {
    addToCart(item);
  };

  // Buy Now Handler
  const handleBuyNow = () => {
    if (stock <= 0) return;

    addToCart(item);
    navigate("/checkout");
  };

  // Check Wishlist
  const isWishlisted = wishlistItems.some((product) => product._id === id);

  // Wishlist Handler
  const handleWishlist = () => {
    if (isWishlisted) {
      removeWishList(id);
    } else {
      addWishList(item);
    }
  };

  return (
    <section className="min-h-screen bg-[#080808] px-5 py-12 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <NavLink
          to="/shop"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-[#D4AF62] mb-8"
        >
          <ArrowLeft size={18} />
          Back to Shop
        </NavLink>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Product Image */}
          <div className="bg-[#111111] border border-[#D4AF62]/20 rounded-2xl flex items-center justify-center p-8 min-h-[350px]">
            <img
              src={image}
              alt={title}
              className="w-full h-[350px] object-contain"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <span className="text-[#D4AF62] uppercase text-sm mb-3">
              {category}
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {title}
            </h1>

            {/* Rating */}
            {rating && (
              <div className="flex items-center gap-2 mb-5">
                <Star className="fill-[#D4AF62] text-[#D4AF62]" size={18} />

                <span className="text-gray-300">{rating.rate || rating}</span>
              </div>
            )}

            {/* Price */}
            <h2 className="text-3xl font-bold text-[#D4AF62] mb-5">
              ₹{Number(price).toFixed(2)}
            </h2>

            {/* Description */}
            <p className="text-gray-400 leading-7 mb-6">{description}</p>

            {/* Stock */}
            <div
              className={`flex items-center gap-2 mb-7 ${
                stock > 0 ? "text-green-500" : "text-red-500"
              }`}
            >
              <Package size={18} />

              {stock > 0 ? `${stock} In Stock` : "Out of Stock"}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              {/* Add to Cart */}
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={stock <= 0}
                className="flex-1 flex items-center justify-center gap-2 bg-[#D4AF62] text-black font-semibold py-3 px-5 rounded-lg hover:bg-[#c49d4e] transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ShoppingBag size={19} />
                Add to Cart
              </button>

              {/* Buy Now */}
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={stock <= 0}
                className="flex-1 flex items-center justify-center gap-2 border border-[#D4AF62] text-[#D4AF62] font-semibold py-3 px-5 rounded-lg hover:bg-[#D4AF62] hover:text-black transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Zap size={19} />
                Buy Now
              </button>

              {/* Wishlist */}
              <button
                type="button"
                onClick={handleWishlist}
                className="flex items-center justify-center gap-2 border border-[#D4AF62] text-[#D4AF62] px-5 py-3 rounded-lg hover:bg-[#D4AF62] hover:text-black transition"
              >
                <Heart
                  size={19}
                  className={isWishlisted ? "fill-[#D4AF62]" : ""}
                />

                {isWishlisted ? "Wishlisted" : "Wishlist"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
