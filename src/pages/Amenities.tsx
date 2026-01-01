import { Waves, Dumbbell, Sparkles, Wine, Car, Users, Briefcase, Baby } from 'lucide-react';

export default function Amenities() {
  const amenities = [
    {
      name: 'Luxury Spa & Wellness',
      description:
        'Indulge in our world-class spa featuring therapeutic treatments, Finnish sauna, steam room, and tranquility lounges.',
      image:
        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80',
      icon: Sparkles,
      features: [
        'Massage Therapy',
        'Facial Treatments',
        'Hydrotherapy Pool',
        'Meditation Garden',
      ],
    },
    {
      name: 'Infinity Pool & Sundeck',
      description:
        'Swim in our rooftop infinity pool with panoramic city views, surrounded by luxury cabanas and attentive poolside service.',
      image:
        'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=1920&q=80',
      icon: Waves,
      features: [
        'Heated Pool',
        'Private Cabanas',
        'Pool Bar',
        'Sunset Lounge',
      ],
    },
    {
      name: 'State-of-the-Art Fitness',
      description:
        'Maintain your wellness routine in our 24/7 fitness center equipped with the latest Technogym equipment and personal training.',
      image:
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80',
      icon: Dumbbell,
      features: [
        'Personal Training',
        'Yoga Studio',
        'Pilates Classes',
        'Cardio Theater',
      ],
    },
    {
      name: 'Wine Cellar & Lounge',
      description:
        'Explore our curated collection of over 500 vintages in our temperature-controlled wine cellar with private tasting rooms.',
      image:
        'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1920&q=80',
      icon: Wine,
      features: [
        'Wine Tastings',
        'Sommelier Service',
        'Private Events',
        'Rare Vintages',
      ],
    },
    {
      name: 'Valet & Concierge',
      description:
        'Our dedicated concierge team is available 24/7 to arrange everything from restaurant reservations to exclusive city experiences.',
      image:
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80',
      icon: Car,
      features: [
        'Valet Parking',
        'Luxury Car Service',
        'Airport Transfer',
        'Event Planning',
      ],
    },
    {
      name: 'Business Center',
      description:
        'Conduct business seamlessly with our fully equipped business center and private meeting rooms with advanced AV technology.',
      image:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80',
      icon: Briefcase,
      features: [
        'Meeting Rooms',
        'High-Speed Internet',
        'Secretarial Services',
        'Video Conferencing',
      ],
    },
    {
      name: 'Event Spaces',
      description:
        'Host unforgettable events in our grand ballroom or intimate salons, with capacity for up to 500 guests and full catering services.',
      image:
        'https://images.unsplash.com/photo-1519167758481-83f29da8787d?auto=format&fit=crop&w=1920&q=80',
      icon: Users,
      features: [
        'Grand Ballroom',
        'Wedding Services',
        'Custom Catering',
        'Event Planning',
      ],
    },
    {
      name: 'Kids Club',
      description:
        'Our supervised kids club offers engaging activities and entertainment, allowing parents to relax while children play safely.',
      image:
        'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1920&q=80',
      icon: Baby,
      features: [
        'Supervised Activities',
        'Educational Programs',
        'Arts & Crafts',
        'Indoor Playground',
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="relative h-[70vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-6">
          <p className="text-amber-400 tracking-[0.3em] text-sm uppercase mb-4">
            World-Class Facilities
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-6">
            Amenities & Experiences
          </h1>
          <p className="text-white/90 text-xl max-w-2xl mx-auto">
            Discover a world of luxury amenities designed for your ultimate
            comfort
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-24">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 bg-amber-400/10 rounded-full flex items-center justify-center mr-4">
                      <amenity.icon className="text-amber-500" size={28} />
                    </div>
                    <h2 className="text-3xl font-serif text-neutral-900">
                      {amenity.name}
                    </h2>
                  </div>

                  <p className="text-neutral-600 text-lg leading-relaxed mb-8">
                    {amenity.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    {amenity.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center text-neutral-700"
                      >
                        <div className="w-2 h-2 bg-amber-500 rounded-full mr-3" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`relative h-[500px] shadow-2xl ${
                    index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${amenity.image})` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Elevate Your Experience
          </h2>
          <p className="text-white/90 text-xl leading-relaxed">
            From sunrise yoga sessions to sunset cocktails by the pool, every
            amenity at L'Élégance is designed to enrich your stay and create
            lasting memories.
          </p>
        </div>
      </section>
    </div>
  );
}
