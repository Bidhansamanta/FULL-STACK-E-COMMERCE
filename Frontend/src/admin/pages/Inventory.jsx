import { useEffect, useState } from "react";
import axios from "axios";
import {
  Search,
  Package,
  AlertTriangle,
  XCircle,
  CheckCircle,
} from "lucide-react";

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const API = "http://localhost:8000/api/v1";

  // Fetch All Products
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API}/product/all-products`);

      setProducts(Array.isArray(res.data.message) ? res.data.message : []);
    } catch (error) {
      console.log("Product Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Stock Calculation
  const totalProducts = products.length;

  const inStock = products.filter((product) => product.stock > 10).length;

  const lowStock = products.filter(
    (product) => product.stock > 0 && product.stock <= 10,
  ).length;

  const outOfStock = products.filter((product) => product.stock === 0).length;

  // Categories
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // Search and Filter
  const filteredProducts = products.filter((product) => {
    const matchSearch =
      product.title.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase());

    const matchCategory = category === "All" || product.category === category;

    return matchSearch && matchCategory;
  });

  const stats = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: Package,
    },
    {
      title: "In Stock",
      value: inStock,
      icon: CheckCircle,
    },
    {
      title: "Low Stock",
      value: lowStock,
      icon: AlertTriangle,
    },
    {
      title: "Out of Stock",
      value: outOfStock,
      icon: XCircle,
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center text-[#D4AF62]">
        Loading Inventory...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Inventory Management
        </h1>

        <p className="text-gray-400 mt-2">
          Manage your products and monitor stock levels.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="bg-[#111111] border border-white/10 rounded-xl p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">{item.title}</p>

                  <h2 className="text-2xl font-bold text-white mt-3">
                    {item.value}
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl bg-[#D4AF62]/10 flex items-center justify-center text-[#D4AF62]">
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search and Filter */}
      <div className="bg-[#111111] border border-white/10 rounded-xl p-5 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              size={19}
            />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#080808] border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white outline-none focus:border-[#D4AF62]"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-[#080808] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-[#D4AF62]"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-[#111111] border border-white/10 rounded-xl p-5">
        <h2 className="text-xl font-semibold text-white mb-6">
          Product Inventory ({filteredProducts.length})
        </h2>

        {filteredProducts.length === 0 ? (
          <p className="text-gray-400 text-center py-10">No products found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 text-sm">
                  <th className="py-4">Product</th>
                  <th className="py-4">SKU</th>
                  <th className="py-4">Category</th>
                  <th className="py-4">Price</th>
                  <th className="py-4">Stock</th>
                  <th className="py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="border-b border-white/5 text-sm"
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-12 h-12 rounded-lg object-cover"
                        />

                        <span className="text-white font-medium">
                          {product.title}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 text-gray-400">
                      {product.sku || "N/A"}
                    </td>

                    <td className="py-4 text-gray-400">{product.category}</td>

                    <td className="py-4 text-white">₹{product.price}</td>

                    <td className="py-4 text-white">{product.stock}</td>

                    <td className="py-4">
                      {product.stock === 0 ? (
                        <span className="text-red-400 bg-red-400/10 px-3 py-1 rounded-full">
                          Out of Stock
                        </span>
                      ) : product.stock <= 10 ? (
                        <span className="text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full">
                          Low Stock
                        </span>
                      ) : (
                        <span className="text-green-400 bg-green-400/10 px-3 py-1 rounded-full">
                          In Stock
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inventory;
