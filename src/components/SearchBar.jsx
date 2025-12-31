const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      placeholder="Search by title"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default SearchBar;
