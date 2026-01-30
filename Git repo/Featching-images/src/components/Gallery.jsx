import React, { useEffect, useState } from 'react';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // PASTE YOUR SCRIPT URL HERE - This is the URL that returns JSON image data
  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzHRylWef_KHOViZ_el9f5qOCNAaLwcGJVWgbDq1vV2M1ooWC6WUrUomH6S00hRF460/exec";

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch(SCRIPT_URL);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        setImages(data);
      } catch (err) {
        console.error("Error fetching images:", err);
        setError(err); // Set error state
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  if (loading) return <div style={{textAlign: 'center', padding: '50px'}}>Loading images...</div>;
  if (error) return <div style={{textAlign: 'center', padding: '50px', color: 'red'}}>Error: {error.message}</div>;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Ayanshi Images Gallery</h1> {/* Changed title to match App.jsx context */}
      <div style={{
        columnCount: 3, // Number of columns for Masonry layout
        columnGap: '20px' // Gap between columns
      }}>
        {images.map((img) => (
          <div key={img.id} style={{
            border: '1px solid #ddd',
            borderRadius: '10px',
            overflow: 'hidden',
            marginBottom: '20px', // Space between items in columns
            breakInside: 'avoid-column', // Prevent items from breaking across columns (modern browsers)
            WebkitColumnBreakInside: 'avoid', // For Safari
            pageBreakInside: 'avoid' // For older browsers
          }}>
            <img
              src={img.url}
              alt={img.name}
              style={{ width: '100%', display: 'block', height: 'auto' }} // Ensure images take natural height
              loading="lazy"
            />
            <p style={{ padding: '10px', fontSize: '14px', margin: 0 }}>{img.name}</p>
          </div>
        ))}
      </div>
      {images.length === 0 && !loading && !error && (
        <div style={{textAlign: 'center', padding: '50px'}}>No images found.</div>
      )}
    </div>
  );
};

export default Gallery;