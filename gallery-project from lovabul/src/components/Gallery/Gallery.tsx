import { useEffect, useState } from 'react';
import ImageCard from './ImageCard';

interface ImageData {
  id: string;
  name: string;
  url: string;
}

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzHRylWef_KHOViZ_el9f5qOCNAaLwcGJVWgbDq1vV2M1ooWC6WUrUomH6S00hRF460/exec";

const Gallery = () => {
  const [images, setImages] = useState<ImageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(SCRIPT_URL)
      .then(res => res.json())
      .then(data => {
        setImages(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching images:", err);
        setError("Unable to load gallery.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-pink-300 border-t-pink-600 rounded-full" />
      </div>
    );
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <header className="text-center py-12">
        <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">Elegant Celebrations</p>
        <h1 className="text-4xl md:text-5xl font-light text-gray-800">Wedding Decorations</h1>
        <p className="mt-4 text-gray-500 max-w-xl mx-auto">
          Discover our curated collection of exquisite wedding decoration inspirations
        </p>
      </header>

      <main className="container mx-auto px-4 pb-16">
        <p className="text-center text-sm text-gray-500 mb-8">
          {images.length} {images.length === 1 ? 'inspiration' : 'inspirations'} to explore
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {images.map((img, index) => (
            <ImageCard key={img.id} id={img.id} name={img.name} url={img.url} index={index} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Gallery;
