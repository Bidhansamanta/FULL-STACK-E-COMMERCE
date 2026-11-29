import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import NewArivals from "./pages/NewArivals";
import Categories from "./pages/Categories";
import Layout from "./components/Layout";
import AddProduct from "./pages/AddProduct";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/new-arrivals" element={<NewArivals />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/add-product" element={<AddProduct />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
