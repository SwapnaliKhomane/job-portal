const SearchFilter = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search job..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{ padding: "10px", width: "100%" }}
    />
  );
};

export default SearchFilter;
