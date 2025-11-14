'use client';

import { setRequestMeta } from 'next/dist/server/request-meta';
import ScrollAnimation from './ScrollAnimation';

// Photography images from the public folder
const photos = [
  { src: "/IMG_0712.jpeg", alt: "Photography image 1" },
  { src: "/IMG_2194.jpeg", alt: "Photography image 2" },
  { src: "/IMG_2313.jpeg", alt: "Photography image 3" },
  { src: "/IMG_5054.jpeg", alt: "Photography image 4" },
  { src: "/IMG_5938.jpeg", alt: "Photography image 5" },
  { src: "/IMG_6500.jpeg", alt: "Photography image 6" },
  { src: "/IMG_7617.jpeg", alt: "Photography image 7" },
  { src: "/IMG_5688.jpeg", alt: "Photography image 8" },
  { src: "/IMG_5108.jpeg", alt: "Photography image 10" },
  { src: "/IMG_9407.jpeg", alt: "Photography image 11" },
];

export default function Photography() {
  return (
    <section id="photography" className="py-24">
      <ScrollAnimation>
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-12">
          Photography
        </h2>
      </ScrollAnimation>
      
      {/* This is a CSS-based masonry grid.
        - `columns-1 sm:columns-2 lg:columns-3` creates the responsive columns.
        - `gap-8` sets the space between columns.
        - `space-y-8` adds space between items *within* a column.
      */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
        {photos.map((photo, index) => (
          <ScrollAnimation
            key={`photo-${index}`}
            // `break-inside-avoid` is crucial for masonry. It prevents an item
            // from being split across two columns.
            className="break-inside-avoid"
          >
            <div className="neo-interactive neo-shadow bg-white border-4 border-black rounded-lg p-2">
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-auto rounded-md"
                // Add an error fallback for broken image links
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://placehold.co/600x600/000000/F5F5F4?text=Image+Not+Found";
                }}
              />
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </section>
  );
}

