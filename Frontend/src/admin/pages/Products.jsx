import { useContext, useState } from "react";
import { ProductContext } from "../../context/Product/ProductContext";
import { Package, Plus, Pencil, Trash2, X, Save } from "lucide-react";
import { NavLink } from "react-router-dom";
import axios from "axios";
import OverviewCard from "../components/Overview";
import HeaderText from "../components/HeaderText";
import TableHead from "../components/TableHead";
import SearchInput from "../components/SearchInput";

const DELETE_URL = "http://localhost:8000/api/v1/product/delete-product";
const UPDATE_URL = "http://localhost:8000/api/v1/product/update-product";

const Products = () => {
  const { product = [], setProduct } = useContext(ProductContext);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [updateData, setUpdateData] = useState({
    title: "",
    price: "",
    category: "",
    stock: "",
  });

  // Stock Calculation
  const inStock = product.filter((item) => Number(item.stock) > 0).length;

  // OutOfStock Calculation
  const outOfStock = product.filter((item) => Number(item.stock) === 0).length;

  // Delete Product
  const handleDeleteButton = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this Product?",
    );

    if (!confirmDelete) return;
    try {
      const res = await axios.delete(`${DELETE_URL}/${productId}`, {
        withCredentials: true,
      });

      setProduct((prev) => prev.filter((item) => item._id !== productId));
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  // Open Edit Modal
  const handleEditButton = (item) => {
    setSelectedProduct(item);

    setUpdateData({
      title: item.title || "",
      price: item.price || "",
      category: item.category || "",
      stock: item.stock ?? "",
    });

    setIsEditOpen(true);
  };

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setUpdateData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update Product
  const handleUpdateButton = async (e) => {
    e.preventDefault();

    if (!selectedProduct) return;

    try {
      setLoading(true);

      const res = await axios.put(
        `${UPDATE_URL}/${selectedProduct._id}`,
        updateData,
        {
          withCredentials: true,
        },
      );

      setProduct((prev) =>
        prev.map((item) =>
          item._id === selectedProduct._id ? { ...item, ...updateData } : item,
        ),
      );

      setIsEditOpen(false);
      setSelectedProduct(null);
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  // Search Products
  const filterProduct = product.filter((item) => {
    const search = searchTerm.toLowerCase();
    return (
      item.title?.toLowerCase().includes(search) ||
      item.sku?.toLowerCase().includes(search) ||
      item.category?.toLowerCase().includes(search)
    );
  });

  const productHeadColumns = [
    { key: "product", label: "Product" },
    { key: "category", label: "Category" },
    { key: "price", label: "Price" },
    { key: "stock", label: "Stock" },
    { key: "status", label: "Status" },
    {
      key: "actions",
      label: "Actions",
      className: "text-center",
    },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-white p-5 sm:p-7 lg:p-9">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
        <HeaderText
          heading="Products"
          text=" Manage and organize your store products."
        />

        <NavLink
          to="/admin/addproducts"
          className="flex items-center justify-center gap-2 bg-[#D4AF62] hover:bg-[#c49b4f] text-black font-semibold px-5 py-3 rounded-xl transition-all"
        >
          <Plus size={19} />
          Add New Product
        </NavLink>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        <OverviewCard
          title="Total Products"
          value={product.length}
          description="Products in your store"
          icon={Package}
          iconBg="bg-[#D4AF62]/10"
          iconColor="text-[#D4AF62]"
        />

        <OverviewCard
          title="In Stock"
          value={inStock}
          description="Available products"
          icon={Package}
          iconBg="bg-green-500/10"
          iconColor="text-green-500"
        />

        <OverviewCard
          title="Out of Stock"
          value={outOfStock}
          description="Products unavailable"
          icon={Package}
          iconBg="bg-red-500/10"
          iconColor="text-red-400"
        />
      </div>

      {/* Product Listing */}
      <div className="bg-[#111111] border border-white/10 rounded-2xl overflow-hidden">
        {/* Table Header */}
        <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <h2 className="text-lg font-semibold text-white">All Products</h2>

            <p className="text-sm text-gray-500 mt-1">
              Showing all premium products available in our store.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full sm:w-80">
            <SearchInput search={searchTerm} setSearch={setSearchTerm} />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <TableHead columns={productHeadColumns} />

            <tbody className="divide-y divide-white/5">
              {filterProduct.map((item) => (
                <tr className="hover:bg-white/[0.02] transition" key={item._id}>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#222] border border-white/10 overflow-hidden flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div>
                        <p className="text-sm font-medium text-gray-200">
                          {item.title}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">{item.sku}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-400">
                    {item.category}
                  </td>

                  <td className="px-6 py-5 text-sm text-[#D4AF62] font-semibold">
                    ₹{item.price}
                  </td>

                  <td className="px-6 py-5 text-sm text-orange-200">
                    {item.stock}
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs ${
                        Number(item.stock) > 0
                          ? "bg-green-500/10 text-green-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {Number(item.stock) > 0 ? "In Stock" : "Out of Stock"}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex justify-center gap-2">
                      {/* Edit Button */}
                      <button
                        onClick={() => handleEditButton(item)}
                        className="p-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition"
                      >
                        <Pencil size={17} />
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDeleteButton(item._id)}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filterProduct.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-12 text-gray-500 text-sm"
                  >
                    No products available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Showing {filterProduct.length} products
          </p>

          <p className="text-xs text-[#D4AF62]">ShopORA Admin</p>
        </div>
      </div>

      {/* Edit Product Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-[#111111] border border-white/10 rounded-2xl shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/10">
              <div>
                <h2 className="text-xl font-bold">
                  Edit <span className="text-[#D4AF62]">Product</span>
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  Update your product information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsEditOpen(false)}
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Form */}
            <form
              onSubmit={handleUpdateButton}
              className="p-5 sm:p-6 space-y-5"
            >
              {/* Product Title */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Product Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={updateData.title}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#080808] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF62] transition"
                />
              </div>

              {/* Price and Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Price
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={updateData.price}
                    onChange={handleChange}
                    min="0"
                    required
                    className="w-full bg-[#080808] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF62] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Stock
                  </label>

                  <input
                    type="number"
                    name="stock"
                    value={updateData.stock}
                    onChange={handleChange}
                    min="0"
                    required
                    className="w-full bg-[#080808] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF62] transition"
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Category
                </label>

                <input
                  type="text"
                  name="category"
                  value={updateData.category}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#080808] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#D4AF62] transition"
                />
              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="px-5 py-3 rounded-xl border border-white/10 text-gray-400 hover:text-white transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D4AF62] hover:bg-[#c49b4f] text-black font-semibold disabled:opacity-50 transition"
                >
                  <Save size={17} />
                  {loading ? "Updating..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
