import { MapPin, Plane, Car, Train, Navigation } from 'lucide-react';

export default function Location() {
  const attractions = [
    {
      name: 'Central Park',
      distance: '0.3 miles',
      time: '5 min walk',
    },
    {
      name: 'Metropolitan Museum',
      distance: '0.8 miles',
      time: '10 min drive',
    },
    {
      name: 'Times Square',
      distance: '1.2 miles',
      time: '8 min drive',
    },
    {
      name: 'Broadway Theaters',
      distance: '1.5 miles',
      time: '10 min drive',
    },
    {
      name: 'Fifth Avenue Shopping',
      distance: '0.5 miles',
      time: '7 min walk',
    },
    {
      name: 'Lincoln Center',
      distance: '1.8 miles',
      time: '12 min drive',
    },
  ];

  const transportation = [
    {
      icon: Plane,
      title: 'Airport Transfer',
      description: 'JFK International Airport - 45 minutes',
      details: 'Complimentary luxury car service available',
    },
    {
      icon: Train,
      title: 'Train Station',
      description: 'Grand Central Terminal - 0.6 miles',
      details: '8-minute walk or 3-minute drive',
    },
    {
      icon: Car,
      title: 'Parking',
      description: 'Valet parking available',
      details: '$65 per night with in/out privileges',
    },
    {
      icon: Navigation,
      title: 'Local Transport',
      description: 'Subway entrance adjacent',
      details: 'Easy access to all NYC boroughs',
    },
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="relative h-[70vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-6">
          <p className="text-amber-400 tracking-[0.3em] text-sm uppercase mb-4">
            Find Us
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-6">
            Location
          </h1>
          <p className="text-white/90 text-xl max-w-2xl mx-auto">
            In the heart of the city, steps from everything that matters
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <div className="flex items-center mb-6">
                <MapPin className="text-amber-500 mr-3" size={32} />
                <h2 className="text-3xl font-serif text-neutral-900">
                  Our Address
                </h2>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="text-xl font-serif text-neutral-900 mb-2">
                    L'Élégance Royal Hotel
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    123 Royal Avenue
                    <br />
                    Downtown District
                    <br />
                    New York, NY 10001
                    <br />
                    United States
                  </p>
                </div>

                <div>
                  <p className="text-neutral-900 font-medium mb-1">Phone</p>
                  <a
                    href="tel:+1234567890"
                    className="text-amber-600 hover:text-amber-700 transition-colors duration-300"
                  >
                    +1 234 567 890
                  </a>
                </div>

                <div>
                  <p className="text-neutral-900 font-medium mb-1">Email</p>
                  <a
                    href="mailto:info@lelegance.com"
                    className="text-amber-600 hover:text-amber-700 transition-colors duration-300"
                  >
                    info@lelegance.com
                  </a>
                </div>
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-2 border-neutral-900 text-neutral-900 px-8 py-3 font-medium tracking-wide hover:bg-neutral-900 hover:text-white transition-all duration-300"
              >
                GET DIRECTIONS
              </a>
            </div>

            <div className="relative h-[500px] shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841890926485!2d-73.98823492346652!3d40.75889703525953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="L'Élégance Royal Hotel Location"
              />
            </div>
          </div>

          <div className="mb-24">
            <h2 className="text-3xl font-serif text-neutral-900 mb-12 text-center">
              Transportation
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {transportation.map((item, index) => (
                <div
                  key={index}
                  className="text-center p-6 border border-neutral-200 hover:border-amber-400 transition-colors duration-300"
                >
                  <div className="w-16 h-16 bg-amber-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <item.icon className="text-amber-500" size={32} />
                  </div>
                  <h3 className="text-lg font-serif text-neutral-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-neutral-700 mb-2">{item.description}</p>
                  <p className="text-sm text-neutral-500">{item.details}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-serif text-neutral-900 mb-12 text-center">
              Nearby Attractions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {attractions.map((attraction, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-6 bg-neutral-50 hover:bg-neutral-100 transition-colors duration-300"
                >
                  <div>
                    <h3 className="text-lg font-medium text-neutral-900 mb-1">
                      {attraction.name}
                    </h3>
                    <p className="text-sm text-neutral-600">
                      {attraction.distance}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-amber-600 font-medium">
                      {attraction.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-32">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            The Perfect Location
          </h2>
          <p className="text-white/90 text-xl leading-relaxed">
            Situated in the most prestigious neighborhood, L'Élégance offers
            unparalleled access to cultural landmarks, world-class shopping, and
            fine dining. Experience the best the city has to offer, all within
            minutes of your suite.
          </p>
        </div>
      </section>
    </div>
  );
}
