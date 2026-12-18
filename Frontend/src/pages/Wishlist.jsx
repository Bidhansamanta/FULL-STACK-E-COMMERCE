import { useContext } from "react";
import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { NavLink } from "react-router-dom";
import { WishlistContext } from "../context/Wishlist/WishlistContext";

const Wishlist = () => {
  const { wishlistItems, removeWishList } = useContext(WishlistContext);

  return (
    <section className="min-h-screen bg-[#080808] px-4 py-12 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-3">
            <Heart className="text-[#D4AF62]" size={26} />
            <h1 className="text-3xl font-semibold text-white">My Wishlist</h1>
          </div>

          <p className="text-sm text-gray-400">
            You have {wishlistItems.length} products in your wishlist.
          </p>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#111111] px-5 py-20 text-center">
            <Heart size={55} className="mb-5 text-gray-600" />

            <h2 className="mb-2 text-xl font-semibold text-white">
              Your Wishlist is Empty
            </h2>

            <p className="mb-7 text-sm text-gray-400">
              Explore our collection and save your favourite products.
            </p>

            <NavLink
              to="/shop"
              className="flex items-center gap-2 rounded-lg bg-[#D4AF62] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#c19b4e]"
            >
              <ShoppingBag size={17} />
              Continue Shopping
            </NavLink>
          </div>
        ) : (
          /* Wishlist Products */
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishlistItems.map((item) => (
              <div
                key={item._id}
                className="overflow-hidden rounded-xl border border-white/10 bg-[#111111]"
              >
                {/* Product Image */}
                <div className="relative flex h-56 items-center justify-center bg-white p-5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />

                  <button
                    onClick={() => removeWishList(item._id)}
                    className="absolute right-3 top-3 rounded-full bg-black/80 p-2 text-white transition hover:bg-red-500"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                {/* Product Details */}
                <div className="p-4">
                  <p className="mb-2 text-xs capitalize text-[#D4AF62]">
                    {item.category}
                  </p>

                  <h3 className="mb-2 truncate text-base font-semibold text-white">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-[#D4AF62]">
                      ₹{item.price}
                    </p>

                    <NavLink
                      to={`/productdetails/${item._id}`}
                      className="rounded-lg border border-[#D4AF62] px-3 py-2 text-xs font-medium text-[#D4AF62] transition hover:bg-[#D4AF62] hover:text-black"
                    >
                      View Details
                    </NavLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Wishlist;
