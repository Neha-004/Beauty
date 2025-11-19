import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Trust from './components/Trust';
import WhyChooseUs from './components/WhyChooseUs';
import LocationHours from './components/LocationHours';
import Footer from './components/Footer';
import BookingBar from './components/BookingBar';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div id="hero">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="services">
        <Services />
      </div>
      <div id="gallery">
        <Gallery />
      </div>
      <div id="trust">
        <Trust />
      </div>
      <div id="why-choose-us">
        <WhyChooseUs />
      </div>
      <div id="location-hours">
        <LocationHours />
      </div>
      <Footer />
      <div id="booking">
        <BookingBar />
      </div>
    </div>
  );
}

export default App;
