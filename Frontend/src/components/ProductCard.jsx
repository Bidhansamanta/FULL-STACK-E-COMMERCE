import { NavLink, useNavigate } from "react-router-dom";
import { Heart, ShoppingBag, Star, Package, Zap } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../context/Cart/CartContext";
import { WishlistContext } from "../context/Wishlist/WishlistContext";

const ProductCard = ({ item }) => {
  const { _id, title, image, description, category, price, stock, rating } =
    item;

  const { addToCart } = useContext(CartContext);

  const navigate = useNavigate();

  // Wishlist Context
  const { wishlistItems, addWishList, removeWishList } =
    useContext(WishlistContext);

  // Check Wishlist Product
  const isWishlisted = wishlistItems.some((product) => product._id === _id);

  // Wishlist Handler
  const handleWishlist = (e) => {
    e.stopPropagation();

    if (isWishlisted) {
      removeWishList(_id);
    } else {
      addWishList(item);
    }
  };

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

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#D4AF62]/20 bg-[#111111] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF62]/60 hover:shadow-xl hover:shadow-[#D4AF62]/10">
      {/* Product Image */}
      <div className="relative flex h-32 shrink-0 items-center justify-center overflow-hidden bg-[#181818] p-3 sm:h-40 lg:h-44">
        <NavLink
          to={`/productdetails/${_id}`}
          className="flex h-full w-full items-center justify-center"
        >
          <img
            src={image}
            alt={title}
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
          />
        </NavLink>

        {/* Category */}
        <span className="absolute left-2 top-2 max-w-[65%] truncate rounded-full bg-[#D4AF62] px-2 py-1 text-[10px] font-semibold capitalize text-black sm:text-xs">
          {category}
        </span>

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF62]/30 bg-[#080808] text-[#D4AF62]"
        >
          <Heart
            size={16}
            className={`rounded-full p-0.5 transition-colors duration-300 ${
              isWishlisted
                ? "fill-[#D4AF62] text-[#D4AF62]"
                : "text-[#D4AF62] hover:fill-[#D4AF62] hover:text-black"
            }`}
          />
        </button>
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <NavLink to={`/productdetails/${_id}`}>
          <h3 className="mb-1 line-clamp-1 text-sm font-semibold text-white transition-colors group-hover:text-[#D4AF62] sm:text-base">
            {title}
          </h3>
        </NavLink>

        {/* Description */}
        <p className="mb-2 line-clamp-2 min-h-8 text-[11px] leading-4 text-gray-400 sm:text-xs sm:leading-5">
          {description}
        </p>

        {/* Rating */}
        <div className="flex min-h-2 items-center gap-1">
          {rating && (
            <>
              <Star size={13} className="fill-[#D4AF62] text-[#D4AF62]" />
              <span className="text-xs text-gray-300">
                {rating.rate || rating}
              </span>
            </>
          )}
        </div>

        {/* Price and Stock */}
        <div className="mb-3 mt-auto flex flex-wrap items-center justify-between gap-1">
          <span className="text-base font-bold text-[#D4AF62] sm:text-lg">
            ₹{Number(price).toFixed(2)}
          </span>

          <span
            className={`flex items-center gap-1 text-[10px] sm:text-xs ${
              stock > 0 ? "text-green-500" : "text-red-500"
            }`}
          >
            <Package size={13} />
            {stock > 0 ? `${stock} In Stock` : "Out of Stock"}
          </span>
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={stock <= 0}
          className="mb-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#D4AF62] bg-[#D4AF62] px-2 py-2.5 text-xs font-semibold text-black transition duration-300 hover:bg-transparent hover:text-[#D4AF62] disabled:cursor-not-allowed disabled:opacity-40 sm:gap-2 sm:py-3 sm:text-sm"
        >
          <ShoppingBag size={15} />
          Add to Cart
        </button>

        {/* Buy Now */}
        <button
          type="button"
          onClick={handleBuyNow}
          disabled={stock <= 0}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#D4AF62]/60 bg-transparent px-2 py-2.5 text-xs font-semibold text-[#D4AF62] transition duration-300 hover:bg-[#D4AF62] hover:text-black disabled:cursor-not-allowed disabled:opacity-40 sm:gap-2 sm:py-3 sm:text-sm"
        >
          <Zap size={15} />
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
