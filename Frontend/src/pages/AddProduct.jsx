import { useEffect, useState } from "react";
import { Upload, Image as ImageIcon, Loader2, Plus } from "lucide-react";

const URL = "http://localhost:8000/api/v1/product/create-product";

const AddProduct = () => {
  const [productInfo, setProductInfo] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Input change handler
  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    setProductInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Image change handler
  const onImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setProductInfo((prev) => ({
      ...prev,
      image: file,
    }));

    setPreview(URL.createObjectURL(file));
  };

  // Clean up image preview URL
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // Submit handler
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!productInfo.image) {
      setMessage("Please select a product image.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", productInfo.title);
      formData.append("description", productInfo.description);
      formData.append("price", productInfo.price);
      formData.append("category", productInfo.category);
      formData.append("stock", productInfo.stock);
      formData.append("image", productInfo.image);

      const res = await fetch(URL, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create product");
      }

      setMessage(data.message || "Product created successfully!");

      // Reset form after success
      setProductInfo({
        title: "",
        description: "",
        price: "",
        category: "",
        stock: "",
        image: null,
      });

      setPreview(null);

      // Reset file input
      e.target.reset();
    } catch (error) {
      console.error("Add Product Error:", error);
      setMessage(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-5 shadow-sm sm:p-8">

        {/* Header */}
        <div className="mb-7">
          <h1 className="text-2xl font-bold text-gray-800">
            Add New Product
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Fill in the product information below.
          </p>
        </div>

        <form onSubmit={onSubmitHandler} className="space-y-5">

          {/* Product Title */}
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Product Title
            </label>

            <input
              id="title"
              name="title"
              type="text"
              value={productInfo.title}
              onChange={onChangeHandler}
              placeholder="Enter product title"
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Description
            </label>

            <textarea
              id="description"
              name="description"
              rows={4}
              value={productInfo.description}
              onChange={onChangeHandler}
              placeholder="Write product description..."
              required
              className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Price and Stock */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div>
              <label
                htmlFor="price"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Price (₹)
              </label>

              <input
                id="price"
                name="price"
                type="number"
                min="0"
                value={productInfo.price}
                onChange={onChangeHandler}
                placeholder="Enter price"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label
                htmlFor="stock"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Stock
              </label>

              <input
                id="stock"
                name="stock"
                type="number"
                min="0"
                value={productInfo.stock}
                onChange={onChangeHandler}
                placeholder="Enter stock quantity"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Category
            </label>

            <input
              id="category"
              name="category"
              type="text"
              value={productInfo.category}
              onChange={onChangeHandler}
              placeholder="e.g. Laptops, Fashion, Electronics"
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Product Image */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Product Image
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 px-5 py-8 transition hover:border-indigo-500 hover:bg-indigo-50">

              {preview ? (
                <img
                  src={preview}
                  alt="Product Preview"
                  className="mb-4 h-48 w-full rounded-lg object-contain"
                />
              ) : (
                <ImageIcon size={40} className="mb-3 text-gray-400" />
              )}

              <div className="flex items-center gap-2 text-sm font-medium text-indigo-600">
                <Upload size={18} />
                {preview ? "Change Image" : "Choose Product Image"}
              </div>

              <p className="mt-2 text-xs text-gray-400">
                PNG, JPG, WEBP (Maximum 5MB)
              </p>

              <input
                type="file"
                name="image"
                accept="image/png, image/jpeg, image/webp"
                onChange={onImageChange}
                required={!productInfo.image}
                className="hidden"
              />
            </label>

            {productInfo.image && (
              <p className="mt-2 text-sm text-green-600">
                Selected: {productInfo.image.name}
              </p>
            )}
          </div>

          {/* Message */}
          {message && (
            <div
              className={`rounded-xl p-3 text-sm ${
                message.toLowerCase().includes("success")
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Creating Product...
              </>
            ) : (
              <>
                <Plus size={18} />
                Add Product
              </>
            )}
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddProduct;