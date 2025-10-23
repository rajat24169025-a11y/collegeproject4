import React from "react";
import { Link } from "react-router-dom";

const ImageCard = ({ data }) => {
  const imageUrl = data.links?.[0]?.href;
  const title = data.data?.[0]?.title;
  const nasa_id = data.data?.[0]?.nasa_id;

  return (
    <Link to={`/image/${nasa_id}`} className="image-card">
      <img src={imageUrl} alt={title} />
      <h3>{title}</h3>
    </Link>
  );
};

export default ImageCard;
