import { useEffect, useRef, useState } from 'react';
import { Users, Sparkles, ShieldCheck, Heart } from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Master Stylists',
    description: 'Our team consists of licensed professionals with decades of combined experience and ongoing advanced training.',
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: Sparkles,
    title: 'Premium Products',
    description: 'We exclusively use top-tier, professional-grade products that nourish and protect your hair while delivering stunning results.',
    color: 'from-rose-500 to-rose-600',
  },
  {
    icon: ShieldCheck,
    title: 'Hygiene Excellence',
    description: 'Adhering to the highest US standards, all tools are sanitized and we maintain a spotless, safe environment for every client.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Heart,
    title: 'Personalized Care',
    description: 'Every service begins with a consultation to understand your unique style, needs, and goals for a truly customized experience.',
    color: 'from-purple-500 to-purple-600',
  },
];

const WhyChooseUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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
    <section ref={sectionRef} className="py-24 px-6 bg-gradient-to-b from-white to-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div
            className={`inline-block px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-6 transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            WHY CHOOSE US
          </div>

          <h2
            className={`text-4xl md:text-5xl font-serif text-stone-900 mb-4 transform transition-all duration-1000 delay-200 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            Excellence in Every <span className="text-amber-600">Detail</span>
          </h2>

          <p
            className={`text-stone-600 max-w-2xl mx-auto transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            We're not just another salon. Discover what makes us the premier destination for beauty and grooming
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`group relative transform transition-all duration-1000 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 h-full border border-stone-100 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                <div className="relative">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-serif text-stone-900 mb-3 group-hover:text-amber-600 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  <p className="text-stone-600 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>

                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </div>

              {hoveredIndex === idx && (
                <div className="absolute -inset-2 bg-gradient-to-r opacity-20 rounded-3xl blur-xl -z-10 animate-pulse"
                  style={{
                    background: `linear-gradient(135deg, ${feature.color.includes('amber') ? '#f59e0b' : feature.color.includes('rose') ? '#f43f5e' : feature.color.includes('blue') ? '#3b82f6' : '#a855f7'}, transparent)`,
                  }}
                />
              )}
            </div>
          ))}
        </div>

        <div
          className={`mt-16 bg-gradient-to-r from-amber-50 to-rose-50 rounded-3xl p-12 text-center transform transition-all duration-1000 delay-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h3 className="text-3xl font-serif text-stone-900 mb-4">
            Ready to Experience the Difference?
          </h3>
          <p className="text-stone-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied clients who trust us with their beauty and grooming needs. Book your appointment today and discover luxury service at its finest.
          </p>
          <button className="px-10 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-full font-medium text-lg hover:scale-105 hover:shadow-2xl hover:shadow-amber-600/50 transition-all duration-300">
            Schedule Your Appointment
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
