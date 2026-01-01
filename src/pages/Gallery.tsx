import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1920&q=80',
      alt: 'Luxury hotel exterior at sunset',
      category: 'Exterior',
    },
    {
      url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=80',
      alt: 'Presidential suite with panoramic views',
      category: 'Rooms',
    },
    {
      url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1920&q=80',
      alt: 'Elegant bedroom with luxury linens',
      category: 'Rooms',
    },
    {
      url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80',
      alt: 'Fine dining restaurant interior',
      category: 'Dining',
    },
    {
      url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1920&q=80',
      alt: 'Gourmet dish presentation',
      category: 'Dining',
    },
    {
      url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80',
      alt: 'Luxury spa treatment room',
      category: 'Spa',
    },
    {
      url: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=1920&q=80',
      alt: 'Rooftop infinity pool at sunset',
      category: 'Pool',
    },
    {
      url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1920&q=80',
      alt: 'Penthouse suite living area',
      category: 'Rooms',
    },
    {
      url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80',
      alt: 'Grand hotel lobby',
      category: 'Lobby',
    },
    {
      url: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1920&q=80',
      alt: 'Executive suite bedroom',
      category: 'Rooms',
    },
    {
      url: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1920&q=80',
      alt: 'Hotel facade at night',
      category: 'Exterior',
    },
    {
      url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80',
      alt: 'Concierge desk service',
      category: 'Services',
    },
    {
      url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1920&q=80',
      alt: 'Deluxe suite interior',
      category: 'Rooms',
    },
    {
      url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1920&q=80',
      alt: 'Wine cellar collection',
      category: 'Dining',
    },
    {
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80',
      alt: 'Restaurant dining atmosphere',
      category: 'Dining',
    },
    {
      url: 'https://images.unsplash.com/photo-1519167758481-83f29da8787d?auto=format&fit=crop&w=1920&q=80',
      alt: 'Grand ballroom event space',
      category: 'Events',
    },
  ];

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;

    if (direction === 'prev') {
      setSelectedImage(
        selectedImage === 0 ? images.length - 1 : selectedImage - 1
      );
    } else {
      setSelectedImage(
        selectedImage === images.length - 1 ? 0 : selectedImage + 1
      );
    }
  };

  return (
    <div className="min-h-screen pt-24">
      <section className="relative h-[70vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-6">
          <p className="text-amber-400 tracking-[0.3em] text-sm uppercase mb-4">
            Visual Journey
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-6">
            Gallery
          </h1>
          <p className="text-white/90 text-xl max-w-2xl mx-auto">
            Explore the beauty and elegance of L'Élégance
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-square overflow-hidden cursor-pointer group"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white text-sm tracking-wider uppercase">
                      {image.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-amber-400 transition-colors duration-300 z-10"
            aria-label="Close lightbox"
          >
            <X size={40} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage('prev');
            }}
            className="absolute left-6 text-white hover:text-amber-400 transition-colors duration-300 z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={48} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage('next');
            }}
            className="absolute right-6 text-white hover:text-amber-400 transition-colors duration-300 z-10"
            aria-label="Next image"
          >
            <ChevronRight size={48} />
          </button>

          <div
            className="relative max-w-7xl max-h-[90vh] mx-auto px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[selectedImage].url}
              alt={images[selectedImage].alt}
              className="w-full h-full object-contain"
            />
            <div className="text-center mt-6">
              <p className="text-white/80 text-sm tracking-wider uppercase">
                {images[selectedImage].category}
              </p>
              <p className="text-white/60 text-sm mt-2">
                {selectedImage + 1} / {images.length}
              </p>
            </div>
          </div>
        </div>
      )}

      <section className="relative py-32">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Experience L'Élégance
          </h2>
          <p className="text-white/90 text-xl leading-relaxed mb-8">
            Every image tells a story of luxury, comfort, and unforgettable
            moments. We invite you to become part of our story.
          </p>
        </div>
      </section>
    </div>
  );
}
