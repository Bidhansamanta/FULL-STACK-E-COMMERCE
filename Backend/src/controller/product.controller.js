import { uploadOnCloudinary } from "../config/cloudinary.js";
import { Product } from "../models/product.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHanlder.js";

// Genarate Stock Kiping Unit(SKU)
const genarateSKU = async (category) => {
  const count = await Product.countDocuments({ category });

  return `${category.toUpperCase()}-${String(count + 1).padStart(4, "0")}`;
};

// Create Product
const createProduct = asyncHandler(async (req, res) => {
  const { title, description, price, category, stock } = req.body;

  // Convert price and stock to Number
  const productPrice = Number(price);
  const productStock = Number(stock);

  // Validate price and stock
  if (
    !Number.isFinite(productPrice) ||
    !Number.isInteger(productStock) ||
    productPrice < 0 ||
    productStock < 0
  ) {
    throw new ApiError(400, "Invalid price or stock");
  }

  // Check image
  if (!req.file) {
    throw new ApiError(400, "Product image is required");
  }

  // Check existing product
  const isProductAlreadyExists = await Product.findOne({
    title,
    description,
  });

  if (isProductAlreadyExists) {
    throw new ApiError(400, "This product already exists");
  }

  // Image Upload to Cloudinary
  const imageURL = await uploadOnCloudinary(req.file.path);

  if (!imageURL || !imageURL.secure_url) {
    throw new ApiError(500, "Image upload failed");
  }

  // Generate SKU
  const sku = await genarateSKU(category);

  // Create product
  const newProduct = await Product.create({
    title,
    description,
    price: productPrice,
    category,
    stock: productStock,
    sku,
    image: imageURL.secure_url,
  });

  // Send Response
  return res
    .status(201)
    .json(new ApiResponse(201, newProduct, "Product created successfully"));
});

// All Products
const getAllProducts = asyncHandler(async (req, res) => {
  const allProducts = await Product.find();

  return res
    .status(200)
    .json(
      new ApiResponse(200, "All Products fetched successfully", allProducts),
    );
});

// Product By Id
const getProductById = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  if (!productId) {
    throw new ApiError(400, "Product Id is required");
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, product, "Product Id Fetch Successfully"));
});

// Update Product
const updateProduct = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  if (!productId) {
    throw new ApiError(400, "Product Id is required");
  }

  const updatedProduct = await Product.findByIdAndUpdate(
    productId,
    { $set: req.body },
    { returnDocument: "after" },
  );

  if (!updatedProduct) {
    throw new ApiError(404, "Product not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, updatedProduct, "Product Updated Successfully"));
});

// Delete Product
const deleteProduct = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  if (!productId) {
    throw new ApiError(400, "Product Id is required");
  }

  const deletedProduct = await Product.findByIdAndDelete(productId);

  if (!deletedProduct) {
    throw new ApiError(404, "Product Not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, deletedProduct, "Product Deleted Successfully"));
});

export {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
