
import { Search, X } from "lucide-react";

const ProductSearch = ({ search, setSearch }) => {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-[#D4AF62]/30 bg-[#111111] px-4 py-3 md:w-80">

      <Search size={18} className="shrink-0 text-[#D4AF62]" />

      <input
        type="text"
        placeholder="Search by product or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
      />

      {search && (
        <button
          type="button"
          onClick={() => setSearch("")}
          className="text-gray-400 transition hover:text-[#D4AF62]"
          aria-label="Clear search"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

export default ProductSearch;
