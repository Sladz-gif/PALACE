import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Users, Wine, Music, Star } from 'lucide-react';
import privateRoom from '@/assets/private-room.jpg';
import greatHall from '@/assets/great-hall.jpg';

const rooms = [
  {
    id: 'great-hall',
    name: 'The Great Hall',
    subtitle: 'Grand Celebrations',
    description: 'Our magnificent banquet hall accommodates up to 200 guests with soaring ceilings, crystal chandeliers, and panoramic city views.',
    capacity: 'Up to 200 guests',
    features: ['Private Bar', 'Live Entertainment Stage', 'Custom Menus', 'AV Equipment'],
    image: greatHall,
  },
  {
    id: 'private-enclave',
    name: 'Private Enclaves',
    subtitle: 'Intimate Gatherings',
    description: 'Luxurious private dining rooms for intimate celebrations. Each enclave features traditional Chinese decor with modern comfort.',
    capacity: '8-20 guests',
    features: ['Personal Chef', 'Sommelier Service', 'Bespoke Menus', 'Private Restroom'],
    image: privateRoom,
  },
];

const Events = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-24 pb-12 bg-gradient-dark">
          <div className="container mx-auto px-6 text-center">
            <h1 className="font-serif text-5xl md:text-6xl text-primary-foreground font-bold mb-4">Private Events</h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              Host unforgettable celebrations in our exclusive event spaces
            </p>
          </div>
      </div>

      <section className="py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 space-y-24">
          {rooms.map((room, index) => (
            <div key={room.id} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              {/* Image */}
              <div className={`relative group cursor-pointer ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-2">
                    {room.subtitle}
                </p>
                <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
                  {room.name}
                </h2>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {room.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                    <div className="flex items-center gap-3">
                        <Users className="text-primary" size={24} />
                        <span className="text-foreground/80 font-medium">{room.capacity}</span>
                    </div>
                    {room.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                            <Star className="text-primary" size={20} />
                            <span className="text-foreground/80">{feature}</span>
                        </div>
                    ))}
                </div>

                <Button
                  variant="hero"
                  size="lg"
                  onClick={() => {
                    const trigger = document.querySelector('[data-inquiry-trigger]');
                    if (trigger) (trigger as HTMLButtonElement).click();
                  }}
                >
                  Inquire Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Events;
