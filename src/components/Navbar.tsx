import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Rooms & Suites', id: 'rooms' },
    { name: 'Amenities', id: 'amenities' },
    { name: 'Dining', id: 'dining' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Location', id: 'location' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-black/95 backdrop-blur-md shadow-2xl py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <button
              onClick={() => handleNavClick('home')}
              className="group flex flex-col items-start"
            >
              <h1 className="text-2xl lg:text-3xl font-serif tracking-wider text-white group-hover:text-amber-400 transition-colors duration-300">
                L'ÉLÉGANCE
              </h1>
              <p className="text-xs tracking-[0.3em] text-amber-400 uppercase">
                Royal Hotel
              </p>
            </button>

            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 text-sm tracking-wide transition-all duration-300 ${
                    currentPage === item.id
                      ? 'text-amber-400 font-medium'
                      : 'text-white/90 hover:text-amber-400'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center space-x-6">
              <a
                href="tel:+1234567890"
                className="flex items-center space-x-2 text-white/90 hover:text-amber-400 transition-colors duration-300"
              >
                <Phone size={16} />
                <span className="text-sm">+1 234 567 890</span>
              </a>
              <button
                onClick={() => handleNavClick('contact')}
                className="bg-amber-400 hover:bg-amber-500 text-black px-6 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 hover:shadow-xl hover:shadow-amber-400/20"
              >
                BOOK NOW
              </button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white p-2"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-black/98 backdrop-blur-lg z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 px-6">
          {navItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-2xl font-light tracking-wider transition-all duration-300 ${
                currentPage === item.id
                  ? 'text-amber-400 scale-110'
                  : 'text-white/90 hover:text-amber-400 hover:scale-105'
              }`}
              style={{
                transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms',
              }}
            >
              {item.name}
            </button>
          ))}

          <div className="flex flex-col items-center space-y-4 pt-8 border-t border-white/20">
            <a
              href="tel:+1234567890"
              className="flex items-center space-x-2 text-white/90 hover:text-amber-400 transition-colors duration-300"
            >
              <Phone size={18} />
              <span>+1 234 567 890</span>
            </a>
            <a
              href="mailto:info@lelegance.com"
              className="flex items-center space-x-2 text-white/90 hover:text-amber-400 transition-colors duration-300"
            >
              <Mail size={18} />
              <span>info@lelegance.com</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
