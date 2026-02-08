import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import heroDish from '@/assets/hero-dish.jpg';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-gradient-dark flex items-center">
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-20 pb-28 md:pb-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-4 opacity-0 animate-slide-in-left stagger-1" style={{ animationFillMode: 'forwards' }}>
              Modern Chinese Cuisine
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 opacity-0 animate-slide-in-left stagger-2" style={{ animationFillMode: 'forwards' }}>
              The Art of
              <span className="block gradient-text-silk">Chinese Dining</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed opacity-0 animate-slide-in-left stagger-3" style={{ animationFillMode: 'forwards' }}>
              Experience culinary mastery where ancient traditions meet contemporary elegance. Every dish tells a story of heritage and innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 animate-slide-in-left stagger-4" style={{ animationFillMode: 'forwards' }}>
              <Button
                variant="hero"
                size="xl"
                onClick={() => {
                  const trigger = document.querySelector('[data-reservation-trigger]');
                  if (trigger) (trigger as HTMLButtonElement).click();
                }}
              >
                Reserve Your Table
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/menu">Explore Menu</Link>
              </Button>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative opacity-0 animate-scale-in stagger-2" style={{ animationFillMode: 'forwards' }}>
              {/* Floating dish image */}
              <div className="relative animate-float">
                <img
                  src={heroDish}
                  alt="Signature dim sum dish"
                  className="w-full max-w-md lg:max-w-lg xl:max-w-xl rounded-2xl shadow-2xl"
                />
                {/* Red glow overlay */}
                <div className="absolute inset-0 rounded-2xl shadow-fire opacity-50 pointer-events-none" />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-primary/30 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-24 md:bottom-12 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in stagger-5 z-20" style={{ animationFillMode: 'forwards' }}>
        <Link to="/menu" className="flex flex-col items-center gap-2 text-primary hover:text-primary/80 transition-colors">
          <span className="text-sm tracking-wide font-medium">Scroll to discover</span>
          <ChevronDown className="animate-bounce" size={24} />
        </Link>
      </div>

      {/* Wave divider at bottom */}
      <div className="hidden md:block absolute bottom-0 left-0 right-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-20"
          preserveAspectRatio="none"
        >
          <path
            d="M0 50C360 100 1080 0 1440 50V100H0V50Z"
            fill="hsl(0 0% 100%)"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
