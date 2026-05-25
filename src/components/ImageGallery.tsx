import { useState } from 'react';
import './ImageGallery.css';

function ImageGallery({ images }: { images: string[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="image-gallery">
      <div className="image-gallery-main">
        <img src={images[activeIndex]} alt="" />
      </div>
      {images.length > 1 && (
        <div className="image-gallery-thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              className={`image-gallery-thumb ${i === activeIndex ? 'image-gallery-thumb-active' : ''}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`View image ${i + 1}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ImageGallery;
