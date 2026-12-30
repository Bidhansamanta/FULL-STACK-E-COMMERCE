import { Route, Routes } from "react-router-dom";

// User Pages
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import ForgetPassword from "./pages/ForgetPassword";
import Categories from "./pages/Categories";
import Contact from "./pages/Contact";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import CategoryDetails from "./pages/CategoryDetails";
import ProductDetails from "./pages/ProductDetails";
import MyOrder from "./pages/MyOrder";
import CheckOut from "./pages/CheckOut";
import OrderSuccess from "./pages/OrderSuccess";

// Layouts
import Layout from "./components/Layout";

// Admin Layouts
import AdminLayout from "./admin/components/AdminLayout";

// Admin Pages
import Dashboard from "./admin/pages/Dashboard";
import Products from "./admin/pages/Products";
import Orders from "./admin/pages/Orders";
import Customers from "./admin/pages/Customers";
import Inventory from "./admin/pages/Inventory";
import AddProduct from "./admin/pages/AddProduct";
import AdminProfile from "./admin/pages/AdminProfile";
import Privecy from "./pages/Privecy";
import Conditions from "./pages/Conditions";
import ResetPassword from "./pages/ResetPassword";

const App = () => {
  return (
    <Routes>
      {/* User Routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/productdetails/:id" element={<ProductDetails />} />
        <Route path="/categories/:categoryName" element={<CategoryDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/about" element={<About />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="/login"
          element={<Login isOpen={true} onClose={() => {}} />}
        />
        <Route
          path="/forget-password"
          element={<ForgetPassword isOpen={true} />}
        />
        <Route
          path="/reset-password/:refreshToken"
          element={<ResetPassword isOpen={true} />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/my-order" element={<MyOrder />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/order-success/:orderId" element={<OrderSuccess />} />
        <Route path="/privecy" element={<Privecy />} />
        <Route path="/terms" element={<Conditions />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="orders" element={<Orders />} />
        <Route path="customers" element={<Customers />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="addproducts" element={<AddProduct />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>
    </Routes>
  );
};

export default App;
