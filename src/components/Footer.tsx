import { Instagram, Facebook, Star } from 'lucide-react';

const Footer = () => {
  const instagramPosts = [
    'https://images.pexels.com/photos/3992870/pexels-photo-3992870.jpeg?auto=compress&cs=tinysrgb&w=300',
    'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=300',
    'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=300',
    'https://images.pexels.com/photos/3065187/pexels-photo-3065187.jpeg?auto=compress&cs=tinysrgb&w=300',
    'https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=300',
    'https://images.pexels.com/photos/3992859/pexels-photo-3992859.jpeg?auto=compress&cs=tinysrgb&w=300',
  ];

  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h3 className="text-2xl font-serif mb-6 text-center">Follow Our Work on Instagram</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {instagramPosts.map((img, idx) => (
              <div
                key={idx}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Instagram post ${idx + 1}`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-12 mb-12 pt-12 border-t border-white/10">
          <div>
            <h3 className="text-2xl font-serif mb-4 text-amber-400">Luxe Salon</h3>
            <p className="text-stone-400 text-sm leading-relaxed mb-4">
              Premium beauty and grooming services delivered by master stylists in a luxurious atmosphere.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-stone-400 text-sm">
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Haircuts</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Hair Coloring</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Highlights</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Beard Grooming</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Facials</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Makeup</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-stone-400 text-sm">
              <li className="hover:text-amber-400 cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Our Team</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Book Online</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Gift Cards</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Reviews</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Reviews</h4>
            <div className="space-y-4">
              <a
                href="#"
                className="flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
              >
                <div className="flex-shrink-0">
                  <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="24" fill="#4285F4" />
                    <path d="M24 10.5c-7.5 0-13.5 6-13.5 13.5s6 13.5 13.5 13.5 13.5-6 13.5-13.5-6-13.5-13.5-13.5z" fill="white" />
                  </svg>
                </div>
                <div>
                  <div className="flex gap-0.5 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-stone-400">1,200+ Reviews</p>
                </div>
              </a>

              <a
                href="#"
                className="flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
              >
                <div className="flex-shrink-0">
                  <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="24" fill="#FF1A1A" />
                    <path d="M24 10.5c-7.5 0-13.5 6-13.5 13.5s6 13.5 13.5 13.5 13.5-6 13.5-13.5-6-13.5-13.5-13.5z" fill="white" />
                  </svg>
                </div>
                <div>
                  <div className="flex gap-0.5 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-stone-400">850+ Reviews</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-stone-400 text-sm">
          <p>© 2024 Luxe Salon. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Cancellation Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
