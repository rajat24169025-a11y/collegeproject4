import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ImageProvider } from "./context/ImageContext";
import GalleryPage from "./pages/GalleryPage";
import ImageDetailPage from "./pages/ImageDetailPage";

const App = () => {
  return (
    <ImageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<GalleryPage />} />
          <Route path="/image/:id" element={<ImageDetailPage />} />
        </Routes>
      </Router>
    </ImageProvider>
  );
};

export default App;
