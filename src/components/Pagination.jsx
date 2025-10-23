import React, { useContext } from "react";
import { ImageContext } from "../context/ImageContext";

const Pagination = () => {
  const { page, setPage, fetchImages, query } = useContext(ImageContext);

  const handleNext = () => {
    setPage(page + 1);
    fetchImages(query, page + 1);
  };

  const handlePrev = () => {
    if (page > 1) {
      setPage(page - 1);
      fetchImages(query, page - 1);
    }
  };

  return (
    <div className="pagination">
      <button onClick={handlePrev} disabled={page === 1}>
        ⬅ Prev
      </button>
      <span>Page {page}</span>
      <button onClick={handleNext}>Next ➡</button>
    </div>
  );
};

export default Pagination;
