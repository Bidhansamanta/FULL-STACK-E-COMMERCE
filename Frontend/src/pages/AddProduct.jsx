import { useRef, useState } from "react";

const AddProduct = () => {
  const [productInfo, setProductInfo] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    image: null,
  });

  const imageRef = useRef(null);

  const onsubmitHandler = async (e) => {
    e.preventDefault();

    try {
      if (!productInfo.image) {
        alert("Please select a product image");
        return;
      }

      const formData = new FormData();

      formData.append("title", productInfo.title);
      formData.append("description", productInfo.description);
      formData.append("price", productInfo.price);
      formData.append("stock", productInfo.stock);
      formData.append("category", productInfo.category);
      formData.append("image", productInfo.image);

      const res = await fetch(
        "http://localhost:8000/api/v1/product/create-product",
        {
          method: "POST",
          body: formData,
          credentials: "include",
        },
      );

      // const data = await res.json();

      // if (!res.ok) {
      //   throw new Error(data.message || "Product creation failed");
      // }
      const responseText = await res.text();

      console.log("Status:", res.status);
      console.log("Backend Response:", responseText);

      if (!res.ok) {
        throw new Error(responseText || "Product creation failed");
      }

      const data = JSON.parse(responseText);
      console.log("Product created successfully:", data);
      console.log("Product created successfully", data);

      alert("Product added successfully!");

      setProductInfo({
        title: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        image: null,
      });

      if (imageRef.current) {
        imageRef.current.value = "";
      }
    } catch (error) {
      console.log("Product creation failed", error);
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Add New Product
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-500">
            Add a new product to your store by filling in the details below.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
          <form className="space-y-6" onSubmit={onsubmitHandler}>
            {/* Product Title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Product Title
              </label>
              <input
                type="text"
                name="title"
                required
                placeholder="Enter product title"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                value={productInfo.title}
                onChange={(e) =>
                  setProductInfo({ ...productInfo, title: e.target.value })
                }
              />
            </div>

            {/* Price & Stock */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Price (₹)
                </label>
                <input
                  type="number"
                  name="price"
                  required
                  placeholder="Enter product price"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  value={productInfo.price}
                  onChange={(e) =>
                    setProductInfo({ ...productInfo, price: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  name="stock"
                  required
                  placeholder="Enter stock quantity"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  value={productInfo.stock}
                  onChange={(e) =>
                    setProductInfo({ ...productInfo, stock: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>
              <input
                type="text"
                name="category"
                required
                placeholder="Enter product category"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                value={productInfo.category}
                onChange={(e) =>
                  setProductInfo({ ...productInfo, category: e.target.value })
                }
              />
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Product Description
              </label>
              <textarea
                rows={5}
                name="description"
                placeholder="Write a detailed product description..."
                required
                className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                value={productInfo.description}
                onChange={(e) =>
                  setProductInfo({
                    ...productInfo,
                    description: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Product Image
              </label>

              <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 sm:p-10">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                    <span className="text-3xl font-light text-blue-600">+</span>
                  </div>

                  <h3 className="text-base font-semibold text-gray-800">
                    Upload Product Image
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Select an image from your device
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    PNG, JPG, JPEG or WEBP
                  </p>

                  {/* Choose File */}
                  <label
                    htmlFor="productImage"
                    className="mt-5 cursor-pointer rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                  >
                    Choose File
                  </label>

                  {/* Image Input */}
                  <input
                    ref={imageRef}
                    id="productImage"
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

                  {/* Selected File Name */}
                  <p className="mt-4 text-xs text-gray-400">
                    {productInfo.image
                      ? productInfo.image.name
                      : "No file selected"}
                  </p>

                  {/* Image Preview */}
                  {productInfo.image && (
                    <img
                      src={URL.createObjectURL(productInfo.image)}
                      alt="Product Preview"
                      className="mt-5 h-40 w-40 rounded-xl border border-gray-200 object-cover"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Add Product Button */}
            <div className="border-t border-gray-200 pt-5">
              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
              >
                Add Product
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AddProduct;
