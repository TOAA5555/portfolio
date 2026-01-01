import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Home from './pages/Home';
import About from './pages/About';
import Rooms from './pages/Rooms';
import Amenities from './pages/Amenities';
import Dining from './pages/Dining';
import Gallery from './pages/Gallery';
import Location from './pages/Location';
import Contact from './pages/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    document.title =
      currentPage === 'home'
        ? "L'Élégance Royal Hotel - Luxury Accommodation"
        : `${currentPage.charAt(0).toUpperCase() + currentPage.slice(1)} - L'Élégance Royal Hotel`;
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'rooms':
        return <Rooms onNavigate={setCurrentPage} />;
      case 'amenities':
        return <Amenities />;
      case 'dining':
        return <Dining onNavigate={setCurrentPage} />;
      case 'gallery':
        return <Gallery />;
      case 'location':
        return <Location />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>{renderPage()}</main>
      <Footer onNavigate={setCurrentPage} />
      <BackToTop />
    </div>
  );
}

export default App;
