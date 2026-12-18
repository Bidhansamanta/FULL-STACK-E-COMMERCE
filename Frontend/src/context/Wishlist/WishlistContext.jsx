import { createContext, useEffect, useState } from "react";

export const WishlistContext = createContext();

export function WishlistContextProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem("wishlistItems");

      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (error) {
      console.error("Failed to load wishlist:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addWishList = (product) => {
    setWishlistItems((prevItems) => {
      const existingProduct = prevItems.find(
        (item) => item._id === product._id,
      );

      if (existingProduct) {
        return prevItems;
      }

      return [...prevItems, product];
    });
  };

  const removeWishList = (id) => {
    setWishlistItems((prevItems) =>
      prevItems.filter((item) => item._id !== id),
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        setWishlistItems,
        addWishList,
        removeWishList,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}
