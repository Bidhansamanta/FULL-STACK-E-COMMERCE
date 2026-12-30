import { useEffect, useState } from "react";
import axios from "axios";
import {
  Search,
  Package,
  AlertTriangle,
  XCircle,
  CheckCircle,
  X,
  Tag,
  Boxes,
  LoaderCircle,
} from "lucide-react";

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Product Preview State
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const API = `${import.meta.env.VITE_API_URL}/api/v1`;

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

  // Open Product Preview
  const handleProductPreview = (product) => {
    setSelectedProduct(product);
    setIsPreviewOpen(true);
  };

  // Close Product Preview
  const closePreview = () => {
    setIsPreviewOpen(false);
    setSelectedProduct(null);
  };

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
      product.description.toLowerCase().includes(search.toLowerCase()) ||
      String(product._id || "")
        .toLowerCase()
        .includes(search.toLowerCase());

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
      <div className="min-h-screen bg-[#080808] flex flex-col items-center justify-center">
        <LoaderCircle
          size={45}
          strokeWidth={2}
          className="text-[#D4AF62] animate-spin"
        />

        <p className="text-gray-400 mt-4 text-sm">Loading Dashboard...</p>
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
                        <button
                          type="button"
                          onClick={() => handleProductPreview(product)}
                          className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 hover:border-[#D4AF62] transition cursor-pointer shrink-0"
                        >
                          <img
                            src={product.image}
                            alt={product.title}
                            className="w-full h-full object-cover"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleProductPreview(product)}
                          className="text-white font-medium text-left hover:text-[#D4AF62] transition"
                        >
                          {product.title}
                        </button>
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

      {/* Product Preview Popup */}
      {isPreviewOpen && selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closePreview}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#111111] border border-white/10 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popup Header */}
            <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/10">
              <div>
                <h2 className="text-xl font-bold text-white">
                  Product <span className="text-[#D4AF62]">Details</span>
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  Product inventory information.
                </p>
              </div>

              <button
                type="button"
                onClick={closePreview}
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Popup Body */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 p-5 sm:p-7">
              {/* Product Image */}
              <div className="bg-[#080808] border border-white/10 rounded-2xl p-4 flex items-center justify-center min-h-[280px]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-full h-full max-h-[350px] object-contain rounded-xl"
                />
              </div>

              {/* Product Information */}
              <div>
                <span
                  className={`inline-block px-3 py-1.5 rounded-full text-xs mb-4 ${
                    Number(selectedProduct.stock) > 10
                      ? "bg-green-500/10 text-green-400"
                      : Number(selectedProduct.stock) > 0
                        ? "bg-yellow-500/10 text-yellow-400"
                        : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {Number(selectedProduct.stock) > 10
                    ? "In Stock"
                    : Number(selectedProduct.stock) > 0
                      ? "Low Stock"
                      : "Out of Stock"}
                </span>

                <h3 className="text-2xl font-bold text-white leading-snug">
                  {selectedProduct.title}
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  SKU: {selectedProduct.sku || "N/A"}
                </p>

                <div className="mt-6 text-3xl font-bold text-[#D4AF62]">
                  ₹{selectedProduct.price}
                </div>

                <div className="mt-7 space-y-5">
                  <div className="flex items-center gap-3 text-sm">
                    <Tag size={18} className="text-[#D4AF62]" />
                    <span className="text-gray-500">Category:</span>
                    <span className="text-white">
                      {selectedProduct.category || "N/A"}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Boxes size={18} className="text-[#D4AF62]" />
                    <span className="text-gray-500">Stock:</span>
                    <span className="text-white">
                      {selectedProduct.stock ?? 0} units
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Package size={18} className="text-[#D4AF62]" />
                    <span className="text-gray-500">Product ID:</span>
                    <span className="text-white text-xs break-all">
                      {selectedProduct._id}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
