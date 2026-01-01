import { Maximize2, Wifi, Coffee, Sparkles, Crown, Building } from 'lucide-react';

interface RoomsProps {
  onNavigate: (page: string) => void;
}

export default function Rooms({ onNavigate }: RoomsProps) {
  const rooms = [
    {
      name: 'Deluxe Suite',
      size: '45 m²',
      price: 'From $450/night',
      image:
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
      features: ['King Bed', 'City View', 'Marble Bathroom', 'Work Desk'],
      description:
        'Elegant and spacious, featuring contemporary design with premium amenities.',
    },
    {
      name: 'Executive Suite',
      size: '65 m²',
      price: 'From $750/night',
      image:
        'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
      features: ['Separate Living Area', 'Panoramic Views', 'Butler Service', 'Mini Bar'],
      description:
        'Sophisticated suite with separate living space and executive amenities.',
    },
    {
      name: 'Royal Suite',
      size: '95 m²',
      price: 'From $1,200/night',
      image:
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      features: ['2 Bedrooms', 'Private Terrace', 'Dining Room', 'Premium Linens'],
      description:
        'Luxurious two-bedroom suite with private terrace and dining facilities.',
    },
    {
      name: 'Presidential Suite',
      size: '150 m²',
      price: 'From $2,500/night',
      image:
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      features: ['Master Suite', 'Private Spa', 'Grand Piano', 'Concierge'],
      description:
        'The pinnacle of luxury with unparalleled space and exclusive amenities.',
    },
    {
      name: 'Penthouse Suite',
      size: '200 m²',
      price: 'From $4,000/night',
      image:
        'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
      features: ['360° Views', 'Private Pool', 'Chef Service', 'Wine Cellar'],
      description:
        'Ultimate luxury penthouse with private pool and personalized service.',
    },
    {
      name: 'Garden Villa',
      size: '120 m²',
      price: 'From $1,800/night',
      image:
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
      features: ['Private Garden', 'Outdoor Lounge', 'Fireplace', 'Jacuzzi'],
      description:
        'Exclusive villa with private garden oasis and outdoor living space.',
    },
  ];

  const amenities = [
    { icon: Wifi, label: 'High-Speed WiFi' },
    { icon: Coffee, label: 'Nespresso Machine' },
    { icon: Sparkles, label: 'Daily Housekeeping' },
    { icon: Crown, label: 'Luxury Linens' },
    { icon: Building, label: 'Smart Room Control' },
    { icon: Maximize2, label: 'Spacious Layouts' },
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="relative h-[70vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-6">
          <p className="text-amber-400 tracking-[0.3em] text-sm uppercase mb-4">
            Accommodations
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-6">
            Rooms & Suites
          </h1>
          <p className="text-white/90 text-xl max-w-2xl mx-auto">
            Experience unparalleled comfort in our meticulously designed spaces
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-neutral-900 mb-6">
              Suite Amenities
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-5xl mx-auto">
              {amenities.map((amenity, index) => (
                <div key={index} className="text-center">
                  <amenity.icon
                    className="text-amber-500 mx-auto mb-3"
                    size={32}
                  />
                  <p className="text-sm text-neutral-700">{amenity.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {rooms.map((room, index) => (
              <div
                key={index}
                className="group bg-white overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500"
              >
                <div className="relative h-80 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${room.image})` }}
                  />
                  <div className="absolute top-4 right-4 bg-amber-400 text-black px-4 py-2 font-medium">
                    {room.price}
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-serif text-neutral-900">
                      {room.name}
                    </h3>
                    <div className="flex items-center text-neutral-600">
                      <Maximize2 size={18} className="mr-2" />
                      <span>{room.size}</span>
                    </div>
                  </div>

                  <p className="text-neutral-600 mb-6">{room.description}</p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {room.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center text-sm text-neutral-700"
                      >
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      onNavigate('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full border-2 border-neutral-900 text-neutral-900 py-3 font-medium tracking-wide hover:bg-neutral-900 hover:text-white transition-all duration-300"
                  >
                    BOOK NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Every Detail Perfected
          </h2>
          <p className="text-white/90 text-lg leading-relaxed mb-8">
            From custom-designed furniture to premium Italian linens, every
            element in our suites is carefully curated to ensure your absolute
            comfort and satisfaction.
          </p>
          <button
            onClick={() => {
              onNavigate('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-amber-400 hover:bg-amber-500 text-black px-10 py-4 font-medium tracking-wide transition-all duration-300"
          >
            RESERVE YOUR SUITE
          </button>
        </div>
      </section>
    </div>
  );
}
