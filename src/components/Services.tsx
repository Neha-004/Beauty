import { useEffect, useRef, useState } from 'react';
import { Scissors, Palette, Sparkles, Scissors as Razor, SmileIcon, Wand2, Crown, Star } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Signature Haircut',
    description: 'Precision cuts tailored to your face shape and lifestyle',
    price: 'From $65',
    image: 'https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Palette,
    title: 'Hair Coloring',
    description: 'Full color transformation with premium, damage-free formulas',
    price: 'From $120',
    image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Sparkles,
    title: 'Highlights & Balayage',
    description: 'Hand-painted dimension for a sun-kissed, natural look',
    price: 'From $180',
    image: 'https://images.pexels.com/photos/3065187/pexels-photo-3065187.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Razor,
    title: 'Beard Sculpting',
    description: 'Expert grooming and shaping for the modern gentleman',
    price: 'From $45',
    image: 'https://images.pexels.com/photos/1570806/pexels-photo-1570806.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: SmileIcon,
    title: 'Luxury Facial',
    description: 'Rejuvenating treatments for radiant, healthy skin',
    price: 'From $95',
    image: 'https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Wand2,
    title: 'Makeup Artistry',
    description: 'Professional makeup for any occasion or event',
    price: 'From $85',
    image: 'https://images.pexels.com/photos/3992859/pexels-photo-3992859.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Crown,
    title: 'Hair Extensions',
    description: 'Premium extensions for length, volume, and luxury',
    price: 'From $350',
    image: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Star,
    title: 'VIP Package',
    description: 'Complete transformation with cut, color, and styling',
    price: 'From $299',
    image: 'https://images.pexels.com/photos/3992870/pexels-photo-3992870.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

const Services = () => {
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

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div
            className={`inline-block px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-6 transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            OUR SERVICES
          </div>

          <h2
            className={`text-4xl md:text-5xl font-serif text-stone-900 mb-4 transform transition-all duration-1000 delay-200 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            Luxury Services, <span className="text-amber-600">Tailored for You</span>
          </h2>

          <p
            className={`text-stone-600 max-w-2xl mx-auto transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            From precision cuts to transformative color, our expert team delivers exceptional results with every service
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform duration-300">
                  <service.icon className="w-6 h-6 text-amber-600" />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-serif text-stone-900 mb-2 group-hover:text-amber-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm text-stone-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium text-amber-600">{service.price}</span>
                  <button className="text-sm text-stone-600 group-hover:text-amber-600 transition-colors duration-300 font-medium">
                    Learn More →
                  </button>
                </div>
              </div>

              <div className="absolute inset-0 border-2 border-amber-600/0 group-hover:border-amber-600/50 rounded-2xl transition-all duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-stone-900 text-white rounded-full font-medium hover:bg-amber-600 transition-all duration-300 hover:scale-105 hover:shadow-xl">
            View Full Service Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
