import { useEffect, useState } from 'react';
import { Calendar, X } from 'lucide-react';

const BookingBar = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 800) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isHidden) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transform transition-all duration-500 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="bg-gradient-to-r from-stone-900 to-stone-800 backdrop-blur-lg border-t border-white/10 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="hidden md:flex items-center gap-3">
              <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white font-medium">Ready to Transform Your Look?</p>
                <p className="text-stone-400 text-sm">Book your appointment today</p>
              </div>
            </div>

            <div className="md:hidden flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <p className="text-white font-medium text-sm">Book Your Appointment</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-6 md:px-8 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-full font-medium hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-amber-600/50 text-sm md:text-base">
              Schedule Now
            </button>

            <button
              onClick={() => setIsHidden(true)}
              className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingBar;
