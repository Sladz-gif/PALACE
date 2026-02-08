import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Users, Wine, Music, Star } from 'lucide-react';
import privateRoom from '@/assets/private-room.jpg';
import greatHall from '@/assets/great-hall.jpg';
import { Link } from 'react-router-dom';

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

type Props = {
  compact?: boolean;
};

const EventsSection = ({ compact = false }: Props) => {
  const [activeRoom, setActiveRoom] = useState(0);

  const getFeatureIcon = (feature: string) => {
    if (feature.includes('Bar') || feature.includes('Sommelier')) return <Wine size={16} />;
    if (feature.includes('Entertainment') || feature.includes('Live')) return <Music size={16} />;
    if (feature.includes('guests')) return <Users size={16} />;
    return <Star size={16} />;
  };

  return (
    <section
      id="events"
      className={`${compact ? 'py-16' : 'py-24'} bg-gradient-dark relative overflow-hidden`}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-3">
            {compact ? 'Events Preview' : 'Private Events'}
          </p>
          <h2
            className={`font-serif font-bold text-primary-foreground mb-4 ${
              compact ? 'text-3xl md:text-4xl' : 'text-4xl md:text-5xl lg:text-6xl'
            }`}
          >
            {compact ? 'Celebrate at The Palace' : 'The Palace Suites'}
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Host unforgettable celebrations in our exclusive event spaces
          </p>
        </div>

        {/* Room Selector */}
        {!compact && (
          <div className="flex justify-center gap-4 mb-12">
            {rooms.map((room, index) => (
              <button
                key={room.id}
                onClick={() => setActiveRoom(index)}
                className={`px-8 py-3 rounded-full font-medium text-sm tracking-wide transition-all duration-300 ${
                  activeRoom === index
                    ? 'bg-primary text-primary-foreground shadow-glow'
                    : 'bg-primary-foreground/10 text-primary-foreground/70 hover:bg-primary-foreground/20 border border-primary-foreground/20'
                }`}
              >
                {room.name}
              </button>
            ))}
          </div>
        )}

        {/* Room Display */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image with overlay */}
          <div className="relative group cursor-pointer order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={rooms[activeRoom].image}
                alt={rooms[activeRoom].name}
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-overlay opacity-60 transition-opacity duration-300 group-hover:opacity-80" />
              
              {/* Hover content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-primary-foreground">
                <div className="flex items-center gap-2 mb-2">
                  <Users size={20} />
                  <span className="font-medium">{rooms[activeRoom].capacity}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(compact ? rooms[activeRoom].features.slice(0, 3) : rooms[activeRoom].features).map(
                    (feature) => (
                      <span
                        key={feature}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-primary-foreground/20 backdrop-blur-sm rounded-full text-sm"
                      >
                        {getFeatureIcon(feature)}
                        {feature}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl shadow-fire opacity-20 pointer-events-none" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="text-primary font-medium tracking-wide uppercase text-sm">
              {rooms[activeRoom].subtitle}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mt-2 mb-6">
              {rooms[activeRoom].name}
            </h3>
            <p className="text-primary-foreground/70 text-lg leading-relaxed mb-8">
              {rooms[activeRoom].description}
            </p>
            
            {/* Features list */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {(compact ? rooms[activeRoom].features.slice(0, 4) : rooms[activeRoom].features).map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 text-primary-foreground/80"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    {getFeatureIcon(feature)}
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {compact ? (
              <div className="pt-2">
                <Button variant="hero" size="lg" asChild>
                  <Link to="/events">Explore Events</Link>
                </Button>
              </div>
            ) : (
              <div className="flex flex-wrap gap-4">
                <Button
                  variant="hero"
                  size="xl"
                  onClick={() => {
                    const widget = document.querySelector('[data-inquiry-trigger]');
                    if (widget) (widget as HTMLButtonElement).click();
                  }}
                >
                  Inquire Now
                </Button>
                <Button variant="heroOutline" size="xl" asChild>
                  <a href="#about">Learn More</a>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
