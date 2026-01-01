import { useState, useEffect } from 'react';
import { ChevronDown, Award, Users, Star, Sparkles } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const highlights = [
    {
      title: 'Luxury Accommodations',
      description: 'Exquisitely designed suites with panoramic city views',
      icon: Award,
      image:
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=80',
    },
    {
      title: 'Fine Dining',
      description: 'Michelin-starred restaurants and world-class cuisine',
      icon: Star,
      image:
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80',
    },
    {
      title: 'Premium Wellness',
      description: 'State-of-the-art spa and wellness facilities',
      icon: Sparkles,
      image:
        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80',
    },
    {
      title: 'Concierge Excellence',
      description: '24/7 personalized service for unforgettable experiences',
      icon: Users,
      image:
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1920&q=80)',
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="animate-fade-in-up">
            <p className="text-amber-400 tracking-[0.3em] text-sm uppercase mb-4">
              Welcome to
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 tracking-wider">
              L'ÉLÉGANCE
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-light mb-8 tracking-wide">
              Where Timeless Luxury Meets Modern Sophistication
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-amber-400 hover:bg-amber-500 text-black px-10 py-4 text-lg font-medium tracking-wide transition-all duration-300 hover:shadow-2xl hover:shadow-amber-400/30 hover:scale-105"
              >
                BOOK YOUR STAY
              </button>
              <button
                onClick={() => {
                  onNavigate('rooms');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="border-2 border-white text-white px-10 py-4 text-lg font-medium tracking-wide hover:bg-white hover:text-black transition-all duration-300"
              >
                EXPLORE SUITES
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() =>
            window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
          }
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/80 hover:text-amber-400 transition-colors duration-300 animate-bounce"
          aria-label="Scroll down"
        >
          <ChevronDown size={40} />
        </button>
      </section>

      <section className="py-32 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <p className="text-amber-500 tracking-[0.3em] text-sm uppercase mb-4">
              Five-Star Experience
            </p>
            <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 mb-6">
              Discover Excellence
            </h2>
            <p className="text-neutral-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Immerse yourself in a world of refined luxury, where every detail
              is crafted to perfection and every moment is an experience to
              cherish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="group relative h-96 overflow-hidden cursor-pointer"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${highlight.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                <div className="relative h-full flex flex-col justify-end p-8">
                  <highlight.icon className="text-amber-400 mb-4" size={40} />
                  <h3 className="text-2xl font-serif text-white mb-3">
                    {highlight.title}
                  </h3>
                  <p className="text-white/80 leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <p className="text-5xl font-serif text-amber-400 mb-3">150+</p>
              <p className="text-sm tracking-wider uppercase text-white/80">
                Luxury Suites
              </p>
            </div>
            <div className="text-white">
              <p className="text-5xl font-serif text-amber-400 mb-3">3</p>
              <p className="text-sm tracking-wider uppercase text-white/80">
                Michelin Stars
              </p>
            </div>
            <div className="text-white">
              <p className="text-5xl font-serif text-amber-400 mb-3">98%</p>
              <p className="text-sm tracking-wider uppercase text-white/80">
                Guest Satisfaction
              </p>
            </div>
            <div className="text-white">
              <p className="text-5xl font-serif text-amber-400 mb-3">24/7</p>
              <p className="text-sm tracking-wider uppercase text-white/80">
                Concierge Service
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-500 tracking-[0.3em] text-sm uppercase mb-4">
                About Us
              </p>
              <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 mb-6">
                A Legacy of Excellence
              </h2>
              <p className="text-neutral-600 text-lg leading-relaxed mb-6">
                For over three decades, L'Élégance has been synonymous with
                unparalleled luxury and impeccable service. Nestled in the heart
                of the city, our hotel stands as a testament to timeless elegance
                and contemporary sophistication.
              </p>
              <p className="text-neutral-600 text-lg leading-relaxed mb-8">
                Every corner of our establishment reflects our commitment to
                creating unforgettable experiences, from our meticulously designed
                suites to our world-renowned culinary offerings.
              </p>
              <button
                onClick={() => {
                  onNavigate('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="border-2 border-neutral-900 text-neutral-900 px-8 py-3 font-medium tracking-wide hover:bg-neutral-900 hover:text-white transition-all duration-300"
              >
                LEARN MORE
              </button>
            </div>
            <div className="relative h-[600px]">
              <div
                className="absolute inset-0 bg-cover bg-center shadow-2xl"
                style={{
                  backgroundImage:
                    'url(https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80)',
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
