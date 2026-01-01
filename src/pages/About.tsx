import { Award, Heart, Globe, Crown } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Crown,
      title: 'Excellence',
      description:
        'We set the highest standards in luxury hospitality, ensuring every detail exceeds expectations.',
    },
    {
      icon: Heart,
      title: 'Passion',
      description:
        'Our dedication to creating memorable experiences is reflected in everything we do.',
    },
    {
      icon: Globe,
      title: 'Sustainability',
      description:
        'Committed to environmental responsibility while maintaining luxury standards.',
    },
    {
      icon: Award,
      title: 'Heritage',
      description:
        'Three decades of award-winning service and timeless elegance.',
    },
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="relative h-[70vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-6">
          <p className="text-amber-400 tracking-[0.3em] text-sm uppercase mb-4">
            Our Story
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white">
            About L'Élégance
          </h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="text-4xl font-serif text-neutral-900 mb-6">
                A Heritage of Luxury
              </h2>
              <p className="text-neutral-600 text-lg leading-relaxed mb-6">
                Since 1993, L'Élégance Royal Hotel has been a beacon of luxury
                and sophistication in the heart of the city. Our journey began
                with a vision to create a sanctuary where timeless elegance meets
                contemporary comfort, where every guest is treated like royalty.
              </p>
              <p className="text-neutral-600 text-lg leading-relaxed mb-6">
                What started as a boutique hotel with 50 rooms has blossomed into
                a world-renowned destination featuring 150 luxury suites, three
                Michelin-starred restaurants, and amenities that set the global
                standard for five-star hospitality.
              </p>
              <p className="text-neutral-600 text-lg leading-relaxed">
                Our commitment to excellence has earned us numerous accolades,
                including the prestigious Forbes Five-Star Award for 15
                consecutive years and recognition as one of the World's Best
                Hotels by Travel + Leisure.
              </p>
            </div>
            <div className="relative h-[500px]">
              <div
                className="absolute inset-0 bg-cover bg-center shadow-2xl"
                style={{
                  backgroundImage:
                    'url(https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80)',
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-8 border border-neutral-200 hover:border-amber-400 transition-colors duration-300"
              >
                <value.icon
                  className="text-amber-500 mx-auto mb-6"
                  size={48}
                />
                <h3 className="text-xl font-serif text-neutral-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {value.description}
                </p>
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
              'url(https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Our Philosophy
          </h2>
          <p className="text-white/90 text-xl leading-relaxed mb-8">
            "Luxury is not about excess, but about the perfection of detail. At
            L'Élégance, we believe that true hospitality is an art form—one that
            requires passion, precision, and an unwavering commitment to
            excellence."
          </p>
          <p className="text-amber-400 tracking-wider">
            — Alexandre Beaumont, Founder & Visionary
          </p>
        </div>
      </section>

      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-neutral-900 mb-6">
              Awards & Recognition
            </h2>
            <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
              Our dedication to excellence has been recognized by the world's
              most prestigious hospitality organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 text-center shadow-lg">
              <div className="w-20 h-20 bg-amber-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="text-amber-500" size={40} />
              </div>
              <h3 className="text-xl font-serif text-neutral-900 mb-3">
                Forbes Five-Star
              </h3>
              <p className="text-neutral-600">15 consecutive years</p>
            </div>

            <div className="bg-white p-8 text-center shadow-lg">
              <div className="w-20 h-20 bg-amber-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="text-amber-500" size={40} />
              </div>
              <h3 className="text-xl font-serif text-neutral-900 mb-3">
                World's Best Hotels
              </h3>
              <p className="text-neutral-600">Travel + Leisure 2024</p>
            </div>

            <div className="bg-white p-8 text-center shadow-lg">
              <div className="w-20 h-20 bg-amber-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="text-amber-500" size={40} />
              </div>
              <h3 className="text-xl font-serif text-neutral-900 mb-3">
                AAA Five Diamond
              </h3>
              <p className="text-neutral-600">Since 1998</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
