import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const ImageDetailPage = () => {
  const { id } = useParams();
  const [imageData, setImageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      const res = await fetch(`https://images-api.nasa.gov/search?nasa_id=${id}`);
      const data = await res.json();
      setImageData(data.collection.items[0]);
      setLoading(false);
    };
    fetchDetails();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!imageData) return <p>Image not found.</p>;

  const { title, description, photographer, location, date_created } = imageData.data[0];
  const imageUrl = imageData.links?.[0]?.href;

  return (
    <div className="detail-page">
      <Link to="/" className="back-link">← Back to Gallery</Link>
      <h2>{title}</h2>
      <img src={imageUrl} alt={title} />
      <p><strong>Description:</strong> {description}</p>
      {photographer && <p><strong>Photographer:</strong> {photographer}</p>}
      {location && <p><strong>Location:</strong> {location}</p>}
      <p><strong>Date:</strong> {new Date(date_created).toLocaleDateString()}</p>
      <a href={imageUrl} download>
        <button className="download-btn">⬇ Download Image</button>
      </a>
    </div>
  );
};

export default ImageDetailPage;
