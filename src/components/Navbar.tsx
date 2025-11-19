import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Scissors,
  Star,
  User,
  Wrench,
  Camera,
  StarHalf,
  ShieldCheck,
  MapPin
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'about', label: 'About', icon: User },
    { id: 'services', label: 'Services', icon: Wrench },
    { id: 'gallery', label: 'Gallery', icon: Camera },
    { id: 'trust', label: 'Reviews', icon: StarHalf },
    { id: 'why-choose-us', label: 'Why Choose Us', icon: ShieldCheck },
    { id: 'location-hours', label: 'Location', icon: MapPin }
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'h-12' : 'h-20'
        }`}
        role="navigation"
        aria-label="Main"
      >
        {!isScrolled ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              {/* Logo */}
              <div
                className="flex items-center space-x-3 group cursor-pointer"
                onClick={() => scrollToSection('hero')}
                aria-label="Go to hero"
              >
                <div
                  className={`p-2 rounded-xl transition-all duration-300 ${
                    isScrolled
                      ? 'bg-amber-100 text-amber-600'
                      : 'bg-white/10 text-white backdrop-blur-sm border border-white/20'
                  } group-hover:scale-110`}
                >
                  <Scissors className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span
                    className={`text-xl font-serif font-bold transition-colors duration-300 ${
                      isScrolled ? 'text-gray-900' : 'text-white'
                    }`}
                  >
                    Elite Salon
                  </span>
                  <span
                    className={`text-xs font-light transition-colors duration-300 ${
                      isScrolled ? 'text-amber-600' : 'text-amber-200'
                    }`}
                  >
                    Premium Beauty
                  </span>
                </div>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`font-medium text-sm tracking-wide transition-all duration-300 hover:scale-105 relative group ${
                      isScrolled ? 'text-gray-700 hover:text-amber-600' : 'text-white hover:text-amber-200'
                    }`}
                    aria-label={item.label}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 transition-all duration-300 ${
                        isScrolled ? 'w-0 group-hover:w-full' : 'w-full opacity-70 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                ))}

                {/* CTA Button */}
                <button
                  onClick={() => scrollToSection('booking')}
                  className="group relative px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-full font-medium text-sm overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-amber-500/50"
                  aria-label="Book Now"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Book Now
                    <Star className="w-4 h-4" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    isScrolled ? 'text-gray-700 hover:bg-amber-50' : 'text-white hover:bg-white/10'
                  }`}
                  aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-12">
            <div
              className="flex items-center space-x-4 px-4 py-2 rounded-full shadow-lg border backdrop-blur-md"
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,0.60), rgba(255,255,255,0.54))',
                borderColor: 'rgba(250, 204, 21, 0.12)'
              }}
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="p-2 rounded-lg text-slate-700 hover:text-amber-600 transition-all duration-200 hover:bg-amber-50 flex items-center justify-center"
                    title={item.label}
                    aria-label={item.label}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                );
              })}

              <button
                onClick={() => scrollToSection('booking')}
                className="ml-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-full font-medium text-sm hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                aria-label="Book"
                title="Book"
              >
                <Star className="w-4 h-4" />
                <span className="sr-only">Book</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />

        {/* Menu Content */}
        <div
          className={`absolute top-20 left-4 right-4 bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-500 ${
            isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <div className="p-6">
            <div className="space-y-4">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-amber-50 hover:text-amber-600 transition-all duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 border-t border-gray-100">
                <button
                  onClick={() => scrollToSection('booking')}
                  className="w-full px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-full font-medium text-sm hover:shadow-lg transition-all duration-300"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
