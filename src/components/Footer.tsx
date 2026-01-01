import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-white">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-serif tracking-wider mb-2">
              L'ÉLÉGANCE
            </h3>
            <p className="text-xs tracking-[0.3em] text-amber-400 uppercase mb-4">
              Royal Hotel
            </p>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Experience unparalleled luxury and sophistication in the heart of
              the city. Where timeless elegance meets contemporary comfort.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/30 hover:border-amber-400 hover:bg-amber-400/10 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/30 hover:border-amber-400 hover:bg-amber-400/10 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/30 hover:border-amber-400 hover:bg-amber-400/10 transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-6 tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Rooms', 'Amenities', 'Dining', 'Gallery'].map(
                (item) => (
                  <li key={item}>
                    <button
                      onClick={() => {
                        onNavigate(item.toLowerCase());
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-white/70 hover:text-amber-400 transition-colors duration-300 text-sm"
                    >
                      {item}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-6 tracking-wide">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-amber-400 mt-1 flex-shrink-0" />
                <span className="text-white/70 text-sm">
                  123 Royal Avenue, Downtown District, New York, NY 10001
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-amber-400 flex-shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="text-white/70 hover:text-amber-400 transition-colors duration-300 text-sm"
                >
                  +1 234 567 890
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-amber-400 flex-shrink-0" />
                <a
                  href="mailto:info@lelegance.com"
                  className="text-white/70 hover:text-amber-400 transition-colors duration-300 text-sm"
                >
                  info@lelegance.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-6 tracking-wide">
              Newsletter
            </h4>
            <p className="text-white/70 text-sm mb-4">
              Subscribe to receive exclusive offers and updates.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-amber-400 transition-colors duration-300 text-sm"
              />
              <button
                type="submit"
                className="w-full bg-amber-400 hover:bg-amber-500 text-black px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/60 text-sm">
              &copy; {currentYear} L'Élégance Royal Hotel. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <button className="text-white/60 hover:text-amber-400 transition-colors duration-300">
                Privacy Policy
              </button>
              <button className="text-white/60 hover:text-amber-400 transition-colors duration-300">
                Terms of Service
              </button>
              <button className="text-white/60 hover:text-amber-400 transition-colors duration-300">
                Sitemap
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
