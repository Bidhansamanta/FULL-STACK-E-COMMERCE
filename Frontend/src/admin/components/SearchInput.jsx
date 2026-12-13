const SearchInput = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search Customers..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full bg-[#080808] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none focus:border-[#D4AF62] transition"
    />
  );
};

export default SearchInput;
