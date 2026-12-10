import { useContext, useState } from "react";
import {  SlidersHorizontal } from "lucide-react";

import { ProductContext } from "../context/Product/ProductContext";
import ProductCard from "../components/ProductCard";
import ProductSearch from "../components/ProductSearch";

const Shop = () => {
  const {product} = useContext(ProductContext) || [];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(product.map((item) => item.category).filter(Boolean)),
  ];

  const filteredProducts = product.filter((item) => {
    const searchTerm = search.toLowerCase().trim();

    const matchesSearch =
      item.title?.toLowerCase().includes(searchTerm) ||
      item.category?.toLowerCase().includes(searchTerm) ||
      item.description?.toLowerCase().includes(searchTerm);

    const matchesCategory = category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="min-h-screen bg-[#080808] px-4 py-10 sm:px-8 lg:px-12">
      {/* Page Heading */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          Explore Our <span className="text-[#D4AF62]">Collection</span>
        </h1>

        <p className="mt-3 text-sm text-gray-400">
          Discover premium products curated just for you.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <ProductSearch search={search} setSearch={setSearch} />

        {/* Category Filter */}
        <div className="flex items-center gap-3">
          <SlidersHorizontal size={18} className="text-[#D4AF62]" />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-[#D4AF62]/30 bg-[#111111] px-4 py-3 text-sm text-white outline-none"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Count */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">
          All <span className="text-[#D4AF62]">Products</span>
        </h2>

        <p className="text-xs text-gray-400">
          {filteredProducts.length} Products Found
        </p>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((item) => (
            <ProductCard key={item._id} item={item} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h3 className="text-xl font-semibold text-white">
            No Products Found
          </h3>
          <p className="mt-2 text-sm text-gray-400">
            Try searching with another product name.
          </p>
        </div>
      )}
    </section>
  );
};

export default Shop;
