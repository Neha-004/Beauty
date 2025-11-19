import { useEffect, useRef, useState } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-gradient-to-b from-white to-stone-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
          }`}
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-amber-200/30 to-rose-200/30 rounded-3xl blur-2xl" />
            <img
              src="https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Luxury salon interior"
              className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-stone-200">
              <p className="text-4xl font-serif text-amber-600 mb-1">15+</p>
              <p className="text-sm text-stone-600">Years Experience</p>
            </div>
          </div>
        </div>

        <div
          className={`transform transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
          }`}
        >
          <div className="inline-block px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-6">
            OUR STORY
          </div>

          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">
            Where Beauty Meets
            <span className="text-amber-600"> Artistry</span>
          </h2>

          <div className="space-y-4 text-stone-600 leading-relaxed">
            <p>
              Founded with a passion for transforming beauty experiences, we've become the trusted destination for discerning clients who demand excellence. Our team of licensed, master stylists brings decades of combined expertise to every service.
            </p>

            <p>
              We believe that exceptional hair and beauty services should be an experience, not just an appointment. From the moment you step through our doors, you'll discover why our clients consider us their beauty sanctuary.
            </p>

            <p>
              Using only premium, professional-grade products and adhering to the highest US standards of hygiene and care, we ensure every visit leaves you looking and feeling your absolute best.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-6">
            <div>
              <p className="text-3xl font-serif text-amber-600 mb-1">5000+</p>
              <p className="text-sm text-stone-600">Happy Clients</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-amber-600 mb-1">100%</p>
              <p className="text-sm text-stone-600">Licensed Stylists</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-amber-600 mb-1">4.9★</p>
              <p className="text-sm text-stone-600">Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
