import { UtensilsCrossed, Wine, Coffee, Clock } from 'lucide-react';

interface DiningProps {
  onNavigate: (page: string) => void;
}

export default function Dining({ onNavigate }: DiningProps) {
  const restaurants = [
    {
      name: 'Le Jardin',
      cuisine: 'French Fine Dining',
      stars: 3,
      description:
        'Experience culinary artistry at our flagship three-Michelin-starred restaurant, where Chef Michel Beaumont creates innovative French cuisine using seasonal ingredients.',
      image:
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80',
      hours: 'Dinner: 6:00 PM - 11:00 PM',
      dress: 'Formal Attire Required',
      icon: UtensilsCrossed,
    },
    {
      name: 'Sakura',
      cuisine: 'Japanese Kaiseki',
      stars: 2,
      description:
        'Authentic Japanese kaiseki dining featuring the freshest sashimi, expertly crafted sushi, and traditional multi-course tasting menus in an intimate setting.',
      image:
        'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=1920&q=80',
      hours: 'Lunch: 12:00 PM - 3:00 PM | Dinner: 6:00 PM - 10:30 PM',
      dress: 'Smart Casual',
      icon: UtensilsCrossed,
    },
    {
      name: 'The Terrace',
      cuisine: 'Mediterranean',
      stars: 1,
      description:
        'Enjoy Mediterranean-inspired dishes on our stunning rooftop terrace with panoramic city views. Perfect for leisurely brunches and romantic dinners under the stars.',
      image:
        'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1920&q=80',
      hours: 'All Day: 7:00 AM - 11:00 PM',
      dress: 'Resort Casual',
      icon: UtensilsCrossed,
    },
    {
      name: 'Cellar Door',
      cuisine: 'Wine Bar & Tapas',
      stars: 0,
      description:
        'An intimate wine bar featuring over 500 carefully curated vintages paired with artisanal cheeses, charcuterie, and small plates in our historic wine cellar.',
      image:
        'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1920&q=80',
      hours: '5:00 PM - 1:00 AM',
      dress: 'Smart Casual',
      icon: Wine,
    },
    {
      name: "L'Atelier Café",
      cuisine: 'Café & Patisserie',
      stars: 0,
      description:
        'Parisian-style café serving artisanal pastries, premium coffees, and light fare throughout the day. Perfect for business meetings or afternoon tea.',
      image:
        'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=80',
      hours: '6:00 AM - 8:00 PM',
      dress: 'Casual',
      icon: Coffee,
    },
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="relative h-[70vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-6">
          <p className="text-amber-400 tracking-[0.3em] text-sm uppercase mb-4">
            Culinary Excellence
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-6">
            Dining
          </h1>
          <p className="text-white/90 text-xl max-w-2xl mx-auto">
            Six Michelin stars under one roof
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-neutral-900 mb-6">
              A Gastronomic Journey
            </h2>
            <p className="text-neutral-600 text-lg max-w-3xl mx-auto leading-relaxed">
              L'Élégance is home to some of the world's finest dining
              experiences, with six Michelin stars collectively awarded to our
              restaurants. Each venue offers a unique culinary journey crafted by
              world-renowned chefs.
            </p>
          </div>

          <div className="space-y-24">
            {restaurants.map((restaurant, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`relative h-[500px] shadow-2xl overflow-hidden group ${
                    index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${restaurant.image})` }}
                  />
                </div>

                <div
                  className={`${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="flex items-center mb-4">
                    <restaurant.icon
                      className="text-amber-500 mr-3"
                      size={32}
                    />
                    {restaurant.stars > 0 && (
                      <div className="flex">
                        {[...Array(restaurant.stars)].map((_, i) => (
                          <span key={i} className="text-amber-400 text-2xl">
                            ★
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <h2 className="text-3xl font-serif text-neutral-900 mb-2">
                    {restaurant.name}
                  </h2>
                  <p className="text-amber-600 text-sm tracking-wider uppercase mb-6">
                    {restaurant.cuisine}
                  </p>

                  <p className="text-neutral-600 text-lg leading-relaxed mb-6">
                    {restaurant.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    <div className="flex items-start">
                      <Clock size={18} className="text-amber-500 mr-3 mt-1" />
                      <div>
                        <p className="text-sm font-medium text-neutral-900">
                          Hours
                        </p>
                        <p className="text-sm text-neutral-600">
                          {restaurant.hours}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <UtensilsCrossed
                        size={18}
                        className="text-amber-500 mr-3 mt-1"
                      />
                      <div>
                        <p className="text-sm font-medium text-neutral-900">
                          Dress Code
                        </p>
                        <p className="text-sm text-neutral-600">
                          {restaurant.dress}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onNavigate('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="border-2 border-neutral-900 text-neutral-900 px-8 py-3 font-medium tracking-wide hover:bg-neutral-900 hover:text-white transition-all duration-300"
                  >
                    MAKE A RESERVATION
                  </button>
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
              'url(https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Private Dining
          </h2>
          <p className="text-white/90 text-xl leading-relaxed mb-8">
            Host intimate gatherings in our private dining rooms, each designed
            with elegance and equipped with personalized service. Perfect for
            celebrations, business dinners, or exclusive events.
          </p>
          <button
            onClick={() => {
              onNavigate('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-amber-400 hover:bg-amber-500 text-black px-10 py-4 font-medium tracking-wide transition-all duration-300"
          >
            INQUIRE ABOUT PRIVATE DINING
          </button>
        </div>
      </section>

      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-neutral-900 mb-6">
              In-Room Dining
            </h2>
            <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
              Enjoy gourmet cuisine in the comfort of your suite with our 24-hour
              in-room dining service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white shadow-lg">
              <div className="w-16 h-16 bg-amber-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="text-amber-500" size={32} />
              </div>
              <h3 className="text-xl font-serif text-neutral-900 mb-3">
                24/7 Service
              </h3>
              <p className="text-neutral-600">
                Available around the clock for your convenience
              </p>
            </div>

            <div className="text-center p-8 bg-white shadow-lg">
              <div className="w-16 h-16 bg-amber-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <UtensilsCrossed className="text-amber-500" size={32} />
              </div>
              <h3 className="text-xl font-serif text-neutral-900 mb-3">
                Gourmet Menu
              </h3>
              <p className="text-neutral-600">
                Curated selections from all our restaurants
              </p>
            </div>

            <div className="text-center p-8 bg-white shadow-lg">
              <div className="w-16 h-16 bg-amber-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Wine className="text-amber-500" size={32} />
              </div>
              <h3 className="text-xl font-serif text-neutral-900 mb-3">
                Wine Pairing
              </h3>
              <p className="text-neutral-600">
                Expert sommelier recommendations available
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
