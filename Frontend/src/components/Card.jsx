
import { ShoppingCart, Heart } from "lucide-react";
import { NavLink } from "react-router-dom";

const Card = ({ item }) => {

  const {title, image, description, price, category, stock,_id} = item;

  return (
    <NavLink to={`/shop/${_id}`}>
      <div className="group w-full overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gray-50 p-2">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-100"
        />

        {/* Wishlist Icon */}
        <button
          type="button"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-red-50"
        >
          <Heart
            size={19}
            className="text-gray-600 transition hover:fill-red-500 hover:text-red-500"
          />
        </button>
      </div>
      <div className="p-2 sm:p-3">
        <div className="flex justify-between items-center text-center">
          <p className="mb-1 text-[9px] sm:text-xs font-medium uppercase tracking-wider text-gray-600 max-w-[100px] bg-pink-300 p-2 rounded-lg">
          {category}
        </p>
        <p className="text-gray-700">{stock}</p>
        </div>
        <h2 className="line-clamp-1 text-xs sm:text-sm font-semibold text-gray-900">
          {title}
        </h2>
        <p className="mt-1 line-clamp-2 min-h-[28px] text-[10px] sm:text-xs leading-4 text-gray-700">
          {description}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm text-gray-900">
            ₹{price}
          </span>
        </div>
        <button
          onClick={() => onAddToCart?.(item)}
          className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-3 py-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-300 hover:bg-gray-800 active:scale-[0.98]"
        >
          <ShoppingCart size={15} />
          Add to Cart
        </button>
      </div>
    </div>
    </NavLink>
  );
};

export default Card;
