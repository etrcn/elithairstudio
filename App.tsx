
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Calendar from './components/Calendar';
import TimeSlots from './components/TimeSlots';
import HairdresserSelection from './components/HairdresserSelection';
import { SERVICES, GALLERY_IMAGES, HAIRDRESSERS } from './constants';
import { Service, Hairdresser } from './types';

const App: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedHairdresser, setSelectedHairdresser] = useState<Hairdresser | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirmation(true);
    setTimeout(() => {
      setShowConfirmation(false);
      setSelectedTime('');
      setSelectedService(null);
      setSelectedHairdresser(null);
      setCustomerName('');
      setCustomerEmail('');
      setCustomerPhone('');
    }, 5000);
  };

  const handleClear = (setter: (val: string) => void) => {
    setter('');
  };

  const inputWrapperClasses = "relative group";
  const inputClasses = "w-full bg-white border border-stone-200 rounded-xl px-4 py-3 pr-10 focus:border-blue-950 focus:ring-1 focus:ring-blue-950 outline-none transition-all text-blue-950 placeholder-stone-300 appearance-none";
  const clearButtonClasses = "absolute right-3 top-1/2 -translate-y-1/2 text-stone-300 hover:text-blue-950 transition-colors p-1 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 disabled:hidden";
  const selectIconClasses = "absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none transition-colors group-focus-within:text-blue-950";

  const openingHours = [
    { day: 'Montag', time: 'Geschlossen', closed: true },
    { day: 'Dienstag', time: '09:00 - 18:00', closed: false },
    { day: 'Mittwoch', time: '09:00 - 18:00', closed: false },
    { day: 'Donnerstag', time: '09:00 - 18:00', closed: false },
    { day: 'Freitag', time: '09:00 - 18:00', closed: false },
    { day: 'Samstag', time: '08:00 - 16:00', closed: false },
    { day: 'Sonntag', time: 'Geschlossen', closed: true },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <header className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://picsum.photos/id/119/1920/1080"
          alt="Salon Hero"
          className="absolute inset-0 w-full h-full object-cover brightness-50"
        />
        <div className="relative text-center text-white px-6 max-w-4xl">
          <span className="inline-block mb-6 uppercase tracking-[0.3em] text-sm font-medium animate-fade-in">
            Willkommen im Refugium des Stils
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-light mb-8 leading-tight">
            Deine Schönheit ist <br /> <span className="italic">unsere Kunst</span>
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <a href="#booking" className="inline-block bg-white text-blue-950 px-10 py-4 rounded-full text-lg font-semibold hover:bg-stone-100 transition-all shadow-xl">
              Termin vereinbaren
            </a>
            <a href="#hours" className="inline-block bg-transparent border border-white/30 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/10 backdrop-blur-sm transition-all">
              Öffnungszeiten
            </a>
          </div>
        </div>
      </header>

      {/* Opening Hours Section */}
      <section id="hours" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-stone-400 uppercase tracking-widest text-xs font-bold mb-4 block">Wann wir für dich da sind</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-blue-950">Öffnungszeiten</h2>
            <div className="w-16 h-1 bg-blue-950 mx-auto mt-6"></div>
          </div>

          <div className="bg-stone-50 rounded-3xl p-8 md:p-12 shadow-sm border border-stone-100">
            <div className="grid gap-4">
              {openingHours.map((item) => (
                <div
                  key={item.day}
                  className={`flex justify-between items-center py-4 border-b border-stone-200 last:border-0 ${item.closed ? 'opacity-50' : ''}`}
                >
                  <span className="font-serif text-xl font-bold text-blue-950">{item.day}</span>
                  <span className={`font-medium ${item.closed ? 'text-stone-400 italic' : 'text-stone-600'}`}>
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center text-stone-400 text-sm">
              <p><i className="fas fa-info-circle mr-2"></i> Termine außerhalb der Öffnungszeiten nach persönlicher Absprache möglich.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-blue-950">Unsere Leistungen & Preise</h2>
          <div className="w-20 h-1 bg-blue-950 mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((s) => (
            <div key={s.id} className="group bg-white p-8 rounded-2xl border border-stone-100 hover:border-blue-950 transition-all hover:shadow-2xl hover:shadow-stone-200">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-blue-950">{s.name}</h3>
                <span className="text-blue-950 font-serif font-bold">ab {s.price}€</span>
              </div>
              <p className="text-stone-500 mb-6 text-sm leading-relaxed">{s.description}</p>
              <button
                onClick={() => {
                  setSelectedService(s);
                  const el = document.getElementById('booking');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-blue-950 font-bold text-sm uppercase tracking-widest flex items-center group-hover:translate-x-2 transition-transform"
              >
                Auswählen <i className="fas fa-arrow-right ml-2 text-xs"></i>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-blue-950">Impressionen</h2>
              <p className="text-stone-500 max-w-lg">
                Ein Blick in unsere Welt. Modernes Ambiente trifft auf professionelles Handwerk und eine entspannte Atmosphäre.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {GALLERY_IMAGES.map((img, i) => (
              <div key={i} className={`relative overflow-hidden rounded-2xl ${i === 0 ? 'md:col-span-2 md:row-span-2 h-[400px] md:h-[624px]' : 'h-[200px] md:h-[300px]'}`}>
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="text-white font-medium text-lg">{img.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-blue-950">Online Terminbuchung</h2>
          <p className="text-stone-500">Wähle deinen Wunschtermin bequem von zu Hause aus.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Calendar selectedDate={selectedDate} onDateChange={setSelectedDate} />
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 h-full">
              <TimeSlots selectedTime={selectedTime} onTimeChange={setSelectedTime} />

              <HairdresserSelection
                selectedHairdresser={selectedHairdresser}
                onHairdresserChange={setSelectedHairdresser}
              />

              <hr className="my-8 border-stone-100" />

              <div className={`transition-all duration-500 ${!selectedTime || !selectedHairdresser ? 'opacity-50 pointer-events-none grayscale' : ''}`}>
                <h3 className="font-serif text-2xl font-bold mb-6 text-blue-950">Buchungsdetails</h3>
                <form onSubmit={handleBooking} className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2 ml-1">Gewählte Leistung</label>
                      <div className={inputWrapperClasses}>
                        <select
                          value={selectedService?.id || ''}
                          onChange={(e) => setSelectedService(SERVICES.find(s => s.id === e.target.value) || null)}
                          className={inputClasses}
                          required
                          disabled={!selectedTime || !selectedHairdresser}
                        >
                          <option value="">Wähle eine Leistung...</option>
                          {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name} ({s.price}€)</option>)}
                        </select>
                        <div className={selectIconClasses}>
                          <i className="fas fa-chevron-down text-xs"></i>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2 ml-1">Vor- & Nachname</label>
                      <div className={inputWrapperClasses}>
                        <input
                          type="text"
                          placeholder="Maximilian Muster"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className={inputClasses}
                          required
                          disabled={!selectedTime || !selectedHairdresser}
                        />
                        <button
                          type="button"
                          onClick={() => handleClear(setCustomerName)}
                          className={clearButtonClasses}
                          disabled={!customerName || !selectedTime || !selectedHairdresser}
                        >
                          <i className="fas fa-times-circle"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2 ml-1">E-Mail Adresse</label>
                      <div className={inputWrapperClasses}>
                        <input
                          type="email"
                          placeholder="max@beispiel.de"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          className={inputClasses}
                          required
                          disabled={!selectedTime || !selectedHairdresser}
                        />
                        <button
                          type="button"
                          onClick={() => handleClear(setCustomerEmail)}
                          className={clearButtonClasses}
                          disabled={!customerEmail || !selectedTime || !selectedHairdresser}
                        >
                          <i className="fas fa-times-circle"></i>
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2 ml-1">Telefonnummer</label>
                      <div className={inputWrapperClasses}>
                        <input
                          type="tel"
                          placeholder="+49 123 456789"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className={inputClasses}
                          required
                          disabled={!selectedTime || !selectedHairdresser}
                        />
                        <button
                          type="button"
                          onClick={() => handleClear(setCustomerPhone)}
                          className={clearButtonClasses}
                          disabled={!customerPhone || !selectedTime || !selectedHairdresser}
                        >
                          <i className="fas fa-times-circle"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-2 pt-6">
                    <button type="submit" disabled={!selectedTime || !selectedHairdresser} className="w-full bg-blue-950 text-white py-4 rounded-xl font-bold hover:bg-blue-900 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-blue-950/10 disabled:opacity-50 disabled:cursor-not-allowed">
                      <span>Termin verbindlich buchen</span>
                      <i className="fas fa-check"></i>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {showConfirmation && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-blue-950/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-3xl p-12 max-w-md text-center shadow-2xl scale-110 transition-transform">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
                <i className="fas fa-calendar-check"></i>
              </div>
              <h3 className="text-3xl font-serif font-bold mb-4 text-blue-950">Termin Bestätigt!</h3>
              <p className="text-stone-500 mb-8">
                Vielen Dank! Wir haben deinen Termin am <br />
                <strong>{selectedDate.toLocaleDateString('de-DE')} um {selectedTime} Uhr</strong> <br />
                {selectedHairdresser && <span>bei <strong>{selectedHairdresser.name}</strong><br /></span>}
                reserviert. Eine Bestätigung wurde an deine E-Mail gesendet.
              </p>
              <button
                onClick={() => setShowConfirmation(false)}
                className="bg-blue-950 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-900 transition-all"
              >
                Schließen
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-stone-50 py-16 px-6 border-t border-stone-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-blue-950 rounded-full flex items-center justify-center text-white">
                <i className="fas fa-scissors"></i>
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight text-blue-950">ELEGANCE</span>
            </div>
            <p className="text-stone-500 max-w-md leading-relaxed">
              Dein exklusiver Salon für erstklassiges Styling und individuelle Beratung. Wir freuen uns darauf, dich in unseren Räumlichkeiten begrüßen zu dürfen.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-10 h-10 bg-white border border-stone-200 rounded-full flex items-center justify-center text-stone-400 hover:text-blue-950 hover:border-blue-950 transition-all">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white border border-stone-200 rounded-full flex items-center justify-center text-stone-400 hover:text-blue-950 hover:border-blue-950 transition-all">
                <i className="fab fa-facebook-f"></i>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs text-stone-400 mb-6">Standort</h4>
            <p className="text-stone-700 leading-loose">
              Musterstraße 123 <br />
              10115 Berlin <br />
              Deutschland
            </p>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs text-stone-400 mb-6">Kontakt</h4>
            <p className="text-stone-700 leading-loose">
              +49 (0) 30 12345678 <br />
              info@elegance-hair.de <br />
              Mo - Sa: 09:00 - 19:00
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center text-stone-400 text-sm">
          <p>© 2024 Elegance Hair Studio. Alle Rechte vorbehalten.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-blue-950">Impressum</a>
            <a href="#" className="hover:text-blue-950">Datenschutz</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
