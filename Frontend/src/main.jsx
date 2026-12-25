import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { ProductContextProvider } from "./context/Product/ProductContext.jsx";
import { UserContextProvider } from "./context/User/UserContext.jsx";
import { CartContextProvider } from "./context/Cart/CartContext.jsx";
import { WishlistContextProvider } from "./context/Wishlist/WishlistContext.jsx";
import ProfileContextProvider from "./context/Profile/ProfileContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <WishlistContextProvider>
      <CartContextProvider>
        <ProductContextProvider>
          <UserContextProvider>
            <ProfileContextProvider>
              <App />
            </ProfileContextProvider>
          </UserContextProvider>
        </ProductContextProvider>
      </CartContextProvider>
    </WishlistContextProvider>
  </BrowserRouter>,
);
