import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ReservationWidget from '@/components/ReservationWidget';
import Footer from '@/components/Footer';
import MenuSection from '@/components/MenuSection';
import EventsSection from '@/components/EventsSection';
import greatHall from '@/assets/great-hall.jpg';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navigation />
      <HeroSection />
      
      {/* Brief Menu Preview */}
      <MenuSection compact />

      {/* Brief Events Preview */}
      <EventsSection compact />

      {/* Brief About Preview */}
      <section id="about" className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 md:order-1">
              <div className="absolute -top-6 -left-6 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
              <img
                src={greatHall}
                alt="Inside the Palace"
                className="w-full rounded-2xl shadow-2xl relative"
              />
              <div className="absolute inset-0 rounded-2xl shadow-fire opacity-20 pointer-events-none" />
            </div>
            <div className="order-1 md:order-2">
              <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-3">
                About Us
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Heritage, Elegance, and Flavor
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Discover the story behind Palace—where ancient culinary traditions meet modern artistry.
                Step into an atmosphere of refined hospitality and unforgettable flavors.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ReservationWidget />
    </div>
  );
};

export default Home;
