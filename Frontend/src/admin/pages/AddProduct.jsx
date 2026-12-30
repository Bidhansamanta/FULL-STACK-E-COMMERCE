import {
  PackagePlus,
  Upload,
  ImagePlus,
  ArrowLeft,
  LoaderCircle,
} from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";

const AddProduct = () => {
  const [productInfo, setProductInfo] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = `${import.meta.env.VITE_API_URL}/api/v1/product/create-product`;

  const handlesubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const formData = new FormData();

      formData.append("title", productInfo.title);
      formData.append("description", productInfo.description);
      formData.append("price", productInfo.price);
      formData.append("category", productInfo.category);
      formData.append("stock", productInfo.stock);
      formData.append("image", productInfo.image);

      console.log("Submit product", productInfo);

      const res = await axios.post(API_URL, formData, {
        withCredentials: true,
      });

      console.log("Api Response", res.data);

      setProductInfo({
        title: "",
        description: "",
        category: "",
        price: "",
        stock: "",
        image: null,
      });
    } catch (error) {
      console.log(`Error while creating product ${error.message}`);

      setError(
        error.response?.data?.message ||
          error.response?.data?.msg ||
          error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClick = () => {
    setProductInfo({
      title: "",
      description: "",
      price: "",
      category: "",
      stock: "",
      image: null,
    });

    setError("");
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white p-4 pt-8 sm:p-6 sm:pt-8 lg:p-8 lg:pt-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
        <div className="min-w-0">
          <div className="relative flex items-center gap-2 text-gray-500 text-sm mb-3 shrink-0">
            <span>Admin</span>
            <span className="text-gray-700">/</span>
            <span className="text-[#D4AF62] font-medium">Add Product</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Add New Product
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Add a new product to your ShopORA store.
          </p>
        </div>

        <NavLink
          to="/admin/products"
          className="inline-flex items-center justify-center gap-2 border border-white/10 bg-[#111111] px-5 py-3 rounded-xl text-sm text-gray-300 hover:text-[#D4AF62] hover:border-[#D4AF62]/50 hover:bg-[#D4AF62]/5 transition-all duration-300"
        >
          <ArrowLeft size={17} />
          Back to Products
        </NavLink>
      </div>

      {/* Form */}
      <div className="max-w-5xl">
        <div className="bg-gradient-to-br from-[#111111] to-[#0B0B0B] border border-white/10 rounded-2xl p-5 sm:p-8 shadow-2xl shadow-black/30">
          {/* Form Header */}
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/10">
            <div className="w-12 h-12 rounded-xl bg-[#D4AF62]/10 border border-[#D4AF62]/20 flex items-center justify-center">
              <PackagePlus className="text-[#D4AF62]" size={24} />
            </div>

            <div>
              <h2 className="text-xl font-semibold tracking-wide">
                Product Information
              </h2>
              <p className="text-gray-500 text-xs mt-1">
                Enter your product details below.
              </p>
            </div>
          </div>

          <form className="space-y-7" onSubmit={handlesubmit}>
            {/* Error Message */}
            {error && (
              <p className="text-red-500 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            {/* Product Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2.5">
                Product Name
              </label>

              <input
                type="text"
                name="title"
                required
                value={productInfo.title}
                onChange={(e) =>
                  setProductInfo({ ...productInfo, title: e.target.value })
                }
                placeholder="Enter product name"
                className="w-full bg-[#171717] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-gray-600 outline-none focus:border-[#D4AF62]/70 focus:ring-2 focus:ring-[#D4AF62]/10 transition-all duration-300"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2.5">
                Product Description
              </label>

              <textarea
                rows="5"
                required
                placeholder="Write product description..."
                value={productInfo.description}
                onChange={(e) =>
                  setProductInfo({
                    ...productInfo,
                    description: e.target.value,
                  })
                }
                className="w-full bg-[#171717] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-gray-600 outline-none resize-none focus:border-[#D4AF62]/70 focus:ring-2 focus:ring-[#D4AF62]/10 transition-all duration-300"
              />
            </div>

            {/* Category & Brand */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2.5">
                  Category
                </label>

                <select
                  className="w-full bg-[#171717] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-gray-400 outline-none focus:border-[#D4AF62]/70 focus:ring-2 focus:ring-[#D4AF62]/10 transition-all duration-300"
                  required
                  value={productInfo.category}
                  onChange={(e) =>
                    setProductInfo({
                      ...productInfo,
                      category: e.target.value,
                    })
                  }
                >
                  <option value="">Select Category</option>
                  <option>Electronics</option>
                  <option>Fashion</option>
                  <option>Home & Decor</option>
                  <option>Beauty</option>
                  <option>Sports</option>
                  <option>Toys</option>
                  <option>Footwear</option>
                </select>
              </div>
            </div>

            {/* Price & Stock */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2.5">
                  Product Price (₹)
                </label>

                <input
                  type="number"
                  name="price"
                  required
                  value={productInfo.price}
                  onChange={(e) =>
                    setProductInfo({
                      ...productInfo,
                      price: e.target.value,
                    })
                  }
                  placeholder="0.00"
                  className="w-full bg-[#171717] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-gray-600 outline-none focus:border-[#D4AF62]/70 focus:ring-2 focus:ring-[#D4AF62]/10 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2.5">
                  Stock Quantity
                </label>

                <input
                  type="number"
                  name="stock"
                  required
                  value={productInfo.stock}
                  onChange={(e) =>
                    setProductInfo({
                      ...productInfo,
                      stock: e.target.value,
                    })
                  }
                  placeholder="Enter quantity"
                  className="w-full bg-[#171717] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-gray-600 outline-none focus:border-[#D4AF62]/70 focus:ring-2 focus:ring-[#D4AF62]/10 transition-all duration-300"
                />
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Product Image
              </label>

              <div className="border-2 border-dashed border-white/10 bg-[#171717]/60 rounded-2xl p-8 sm:p-12 flex flex-col items-center justify-center text-center hover:border-[#D4AF62]/50 hover:bg-[#D4AF62]/[0.03] transition-all duration-300 cursor-pointer">
                {productInfo.image ? (
                  <div className="mb-5">
                    <img
                      src={URL.createObjectURL(productInfo.image)}
                      alt="Product Preview"
                      className="w-48 h-48 object-cover rounded-2xl border border-[#D4AF62]/30 shadow-lg"
                    />
                  </div>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-2xl bg-[#D4AF62]/10 border border-[#D4AF62]/20 flex items-center justify-center mb-5">
                      <ImagePlus size={30} className="text-[#D4AF62]" />
                    </div>

                    <p className="text-base font-semibold text-gray-200">
                      Upload Product Image
                    </p>
                  </>
                )}

                <p className="text-xs text-gray-500 mt-2">
                  {productInfo.image
                    ? productInfo.image.name
                    : "PNG, JPG or WEBP (Max. 5MB)"}
                </p>

                <label className="mt-6 inline-flex items-center gap-2 bg-[#D4AF62] text-black px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer hover:bg-[#c29b4e] hover:shadow-lg hover:shadow-[#D4AF62]/10 transition-all duration-300">
                  <Upload size={17} />
                  {productInfo.image ? "Change Image" : "Choose Image"}

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      setProductInfo({
                        ...productInfo,
                        image: e.target.files[0],
                      })
                    }
                  />
                </label>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-white/10">
              <button
                type="reset"
                onClick={handleClick}
                className="px-7 py-3.5 rounded-xl border border-white/10 bg-[#171717] text-gray-300 text-sm font-medium hover:bg-white/5 hover:border-white/20 transition-all duration-300"
              >
                Reset
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#D4AF62] text-black text-sm font-bold hover:bg-[#c29b4e] hover:shadow-lg hover:shadow-[#D4AF62]/10 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Creating Product...
                  </>
                ) : (
                  <>
                    <PackagePlus size={18} />
                    Add Product
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
