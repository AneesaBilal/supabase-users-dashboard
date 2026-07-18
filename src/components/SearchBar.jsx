import { useState } from "react";

function SearchBar({ onSearch }) {
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;

    setSearch(value);
    onSearch(value);
  };

  return (
    <input
      type="text"
      className="search-input"
      placeholder="Search by any field..."
      value={search}
      onChange={handleChange}
    />
  );
}

export default SearchBar;