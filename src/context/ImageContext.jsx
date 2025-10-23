import React, { createContext, useState, useEffect } from "react";

export const ImageContext = createContext();

export const ImageProvider = ({ children }) => {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("space");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchImages = async (search = query, currentPage = 1) => {
    setLoading(true);
    try {
      const res = await fetch(`https://images-api.nasa.gov/search?q=${search}&page=${currentPage}`);
      const data = await res.json();
      setImages(data.collection.items || []);
      setError(null);
    } catch {
      setError("Failed to fetch images. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  return (
    <ImageContext.Provider value={{ images, query, setQuery, fetchImages, page, setPage, loading, error }}>
      {children}
    </ImageContext.Provider>
  );
};
