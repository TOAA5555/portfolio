import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    roomType: 'deluxe',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry! We will contact you shortly.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      checkIn: '',
      checkOut: '',
      guests: '1',
      roomType: 'deluxe',
      message: '',
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-6">
          <p className="text-amber-400 tracking-[0.3em] text-sm uppercase mb-4">
            Get In Touch
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-white mb-6">
            Contact & Reservations
          </h1>
          <p className="text-white/90 text-xl max-w-2xl mx-auto">
            We're here to make your stay unforgettable
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
            <div className="text-center p-8 border border-neutral-200 hover:border-amber-400 transition-colors duration-300">
              <div className="w-16 h-16 bg-amber-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="text-amber-500" size={28} />
              </div>
              <h3 className="text-xl font-serif text-neutral-900 mb-4">
                Phone
              </h3>
              <a
                href="tel:+1234567890"
                className="text-amber-600 hover:text-amber-700 transition-colors duration-300 block mb-2"
              >
                +1 234 567 890
              </a>
              <p className="text-sm text-neutral-600">24/7 Reservations</p>
            </div>

            <div className="text-center p-8 border border-neutral-200 hover:border-amber-400 transition-colors duration-300">
              <div className="w-16 h-16 bg-amber-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="text-amber-500" size={28} />
              </div>
              <h3 className="text-xl font-serif text-neutral-900 mb-4">
                Email
              </h3>
              <a
                href="mailto:info@lelegance.com"
                className="text-amber-600 hover:text-amber-700 transition-colors duration-300 block mb-2"
              >
                info@lelegance.com
              </a>
              <p className="text-sm text-neutral-600">General Inquiries</p>
            </div>

            <div className="text-center p-8 border border-neutral-200 hover:border-amber-400 transition-colors duration-300">
              <div className="w-16 h-16 bg-amber-400/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="text-amber-500" size={28} />
              </div>
              <h3 className="text-xl font-serif text-neutral-900 mb-4">
                Address
              </h3>
              <p className="text-neutral-700 mb-2">
                123 Royal Avenue
                <br />
                New York, NY 10001
              </p>
              <p className="text-sm text-neutral-600">Downtown District</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-serif text-neutral-900 mb-6">
                Reservation Request
              </h2>
              <p className="text-neutral-600 mb-8 leading-relaxed">
                Complete the form below and our reservations team will contact
                you within 24 hours to confirm your booking and discuss any
                special requirements.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-neutral-900 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 focus:border-amber-400 focus:outline-none transition-colors duration-300"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-neutral-900 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-neutral-300 focus:border-amber-400 focus:outline-none transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-neutral-900 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-neutral-300 focus:border-amber-400 focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="checkIn"
                      className="block text-sm font-medium text-neutral-900 mb-2"
                    >
                      Check-In Date
                    </label>
                    <input
                      type="date"
                      id="checkIn"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-neutral-300 focus:border-amber-400 focus:outline-none transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkOut"
                      className="block text-sm font-medium text-neutral-900 mb-2"
                    >
                      Check-Out Date
                    </label>
                    <input
                      type="date"
                      id="checkOut"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-neutral-300 focus:border-amber-400 focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="guests"
                      className="block text-sm font-medium text-neutral-900 mb-2"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-300 focus:border-amber-400 focus:outline-none transition-colors duration-300"
                    >
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="roomType"
                      className="block text-sm font-medium text-neutral-900 mb-2"
                    >
                      Room Type
                    </label>
                    <select
                      id="roomType"
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-300 focus:border-amber-400 focus:outline-none transition-colors duration-300"
                    >
                      <option value="deluxe">Deluxe Suite</option>
                      <option value="executive">Executive Suite</option>
                      <option value="royal">Royal Suite</option>
                      <option value="presidential">Presidential Suite</option>
                      <option value="penthouse">Penthouse Suite</option>
                      <option value="villa">Garden Villa</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-neutral-900 mb-2"
                  >
                    Special Requests
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-neutral-300 focus:border-amber-400 focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Any special requests or dietary requirements?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-400 hover:bg-amber-500 text-black px-8 py-4 font-medium tracking-wide transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>SUBMIT RESERVATION</span>
                  <Send size={18} />
                </button>
              </form>
            </div>

            <div>
              <h2 className="text-3xl font-serif text-neutral-900 mb-6">
                Additional Information
              </h2>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <Clock className="text-amber-500 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="text-lg font-medium text-neutral-900 mb-2">
                      Check-In / Check-Out
                    </h3>
                    <p className="text-neutral-600 leading-relaxed">
                      Check-in: 3:00 PM
                      <br />
                      Check-out: 12:00 PM
                      <br />
                      Early check-in and late check-out available upon request
                    </p>
                  </div>
                </div>

                <div className="border-t border-neutral-200 pt-8">
                  <h3 className="text-lg font-medium text-neutral-900 mb-4">
                    Cancellation Policy
                  </h3>
                  <p className="text-neutral-600 leading-relaxed mb-4">
                    Free cancellation up to 48 hours before arrival. Cancellations
                    made within 48 hours will be charged one night's stay.
                  </p>
                  <p className="text-neutral-600 leading-relaxed">
                    For group bookings or extended stays, please contact our
                    reservations team for specific terms and conditions.
                  </p>
                </div>

                <div className="border-t border-neutral-200 pt-8">
                  <h3 className="text-lg font-medium text-neutral-900 mb-4">
                    Payment Methods
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    We accept all major credit cards, bank transfers, and select
                    digital payment methods. Full payment is required at the time
                    of booking for guaranteed reservations.
                  </p>
                </div>

                <div className="border-t border-neutral-200 pt-8">
                  <h3 className="text-lg font-medium text-neutral-900 mb-4">
                    Special Services
                  </h3>
                  <ul className="space-y-2 text-neutral-600">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3" />
                      Airport transfer service
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3" />
                      Personalized concierge service
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3" />
                      In-room dining 24/7
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3" />
                      Spa and wellness appointments
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3" />
                      Private event planning
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Questions?
          </h2>
          <p className="text-white/90 text-xl leading-relaxed mb-8">
            Our dedicated team is available 24/7 to assist with any inquiries or
            special requests. Call us directly at{' '}
            <a
              href="tel:+1234567890"
              className="text-amber-400 hover:text-amber-300 transition-colors duration-300"
            >
              +1 234 567 890
            </a>{' '}
            for immediate assistance.
          </p>
        </div>
      </section>
    </div>
  );
}
