    import React, { useContext, useState, useEffect } from "react";
import { ImageContext } from "../context/ImageContext";

const SearchBar = () => {
  const { fetchImages, setQuery } = useContext(ImageContext);
  const [input, setInput] = useState("");

  // Debounce user input
  useEffect(() => {
    const handler = setTimeout(() => {
      if (input.trim() !== "") {
        setQuery(input);
        fetchImages(input);
      }
    }, 600);
    return () => clearTimeout(handler);
  }, [input]);

  return (
    <div className="search-bar">
      <input className="searchtab"
        type="text"
        placeholder="🔍 Search NASA Images..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
