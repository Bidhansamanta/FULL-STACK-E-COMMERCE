import { Search, SlidersHorizontal } from "lucide-react";

const TableHeader = ({
  title,
  description,
  searchPlaceholder = "Search...",
  searchValue = "",
  onSearchChange,
  onFilterClick,
  filterLabel = "Filter",
}) => {
  return (
    <div className="p-5 sm:p-6 border-b border-white/10">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        {/* Title & Description */}
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>

          <p className="text-xs text-gray-500 mt-1">{description}</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full sm:w-64 bg-[#080808] border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm outline-none focus:border-[#D4AF62]/60 transition"
            />
          </div>

          <button
            type="button"
            onClick={onFilterClick}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/10 text-gray-400 hover:text-[#D4AF62] hover:border-[#D4AF62]/40 transition"
          >
            <SlidersHorizontal size={17} />
            {filterLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TableHeader;
