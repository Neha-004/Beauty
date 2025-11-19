import { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, CheckCircle2, Shield, Award } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Martinez',
    rating: 5,
    text: 'Absolutely stunning results! The balayage was exactly what I wanted. The team is professional, friendly, and truly talented. This is now my go-to salon.',
    service: 'Balayage & Cut',
  },
  {
    name: 'Michael Chen',
    rating: 5,
    text: 'Best barbershop experience in the city. Clean, modern, and the attention to detail is impeccable. My beard has never looked better.',
    service: 'Beard Sculpting',
  },
  {
    name: 'Jessica Thompson',
    rating: 5,
    text: 'I\'ve been coming here for years and they never disappoint. The quality of service and products they use is top-notch. Worth every penny!',
    service: 'Color Correction',
  },
  {
    name: 'David Rodriguez',
    rating: 5,
    text: 'From the consultation to the final result, everything was perfect. They really listened to what I wanted and delivered beyond expectations.',
    service: 'Signature Haircut',
  },
];

const Trust = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-stone-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div
            className={`inline-block px-4 py-2 rounded-full bg-amber-600/20 text-amber-400 text-sm font-medium mb-6 transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            CLIENT TESTIMONIALS
          </div>

          <h2
            className={`text-4xl md:text-5xl font-serif text-white mb-4 transform transition-all duration-1000 delay-200 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            Trusted by <span className="text-amber-400">Thousands</span>
          </h2>

          <p
            className={`text-stone-400 max-w-2xl mx-auto transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            Join over 5,000 satisfied clients who trust us with their beauty and grooming needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div
            className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center transform transition-all duration-1000 delay-400 hover:bg-white/10 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="w-16 h-16 bg-amber-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-amber-400" />
            </div>
            <h3 className="text-2xl font-serif text-white mb-2">Google Verified</h3>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-stone-400 text-sm">4.9 out of 5 stars (1,200+ reviews)</p>
          </div>

          <div
            className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center transform transition-all duration-1000 delay-500 hover:bg-white/10 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="w-16 h-16 bg-amber-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-amber-400" />
            </div>
            <h3 className="text-2xl font-serif text-white mb-2">Yelp Elite</h3>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-stone-400 text-sm">5 stars (850+ reviews)</p>
          </div>

          <div
            className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center transform transition-all duration-1000 delay-600 hover:bg-white/10 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="w-16 h-16 bg-amber-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-amber-400" />
            </div>
            <h3 className="text-2xl font-serif text-white mb-2">Award Winning</h3>
            <p className="text-stone-400 text-sm mt-6">Best Salon 2024<br />Beauty Excellence Award</p>
          </div>
        </div>

        <div
          className={`relative max-w-4xl mx-auto transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="bg-gradient-to-br from-amber-600/10 to-rose-600/10 backdrop-blur-sm border border-white/10 rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-amber-600/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-rose-600/20 rounded-full blur-3xl" />

            <div className="relative">
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-xl md:text-2xl text-white font-light text-center mb-8 leading-relaxed">
                "{testimonials[currentTestimonial].text}"
              </p>

              <div className="text-center">
                <p className="text-white font-medium text-lg mb-1">
                  {testimonials[currentTestimonial].name}
                </p>
                <p className="text-amber-400 text-sm">
                  {testimonials[currentTestimonial].service}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all duration-300 text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all duration-300 text-white"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentTestimonial(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentTestimonial ? 'w-8 bg-amber-400' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-stone-400 text-lg">
            Trusted by <span className="text-amber-400 font-semibold">5,000+</span> satisfied clients
          </p>
        </div>
      </div>
    </section>
  );
};

export default Trust;
