import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from '@/components/ui/sonner';

const Footer = () => {
  const exploreLinks = [
    { name: 'Our Menu', path: '/menu' },
    { name: 'Private Events', path: '/events' },
    { name: 'About Us', path: '/about' },
    { name: 'Gift Cards', path: '#' },
    { name: 'Careers', path: '#' },
    { name: 'Press', path: '#' },
  ];

  return (
    <footer id="footer" className="bg-obsidian text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-3xl font-bold mb-4">PALACE</h3>
            <p className="text-primary-foreground/60 leading-relaxed mb-6">
              Where ancient culinary traditions meet modern elegance. Experience the art of Chinese dining.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-primary-foreground/70">
                <MapPin size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <span>East Legon Hills, Santeo<br />Accra, Ghana</span>
              </li>
              <li>
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary transition-colors"
                >
                  <Phone size={20} className="text-primary flex-shrink-0" />
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@palacedining.com"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary transition-colors"
                >
                  <Mail size={20} className="text-primary flex-shrink-0" />
                  hello@palacedining.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Hours</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-primary-foreground/70">
                <Clock size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-primary-foreground">Lunch</p>
                  <p>Mon-Fri: 11:30am - 2:30pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-primary-foreground/70">
                <Clock size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-primary-foreground">Dinner</p>
                  <p>Mon-Sun: 5:00pm - 11:00pm</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-primary-foreground/70">
                <Clock size={20} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-primary-foreground">Weekend Brunch</p>
                  <p>Sat-Sun: 10:00am - 3:00pm</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Explore</h4>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  {link.path.startsWith('/') ? (
                    <Link
                      to={link.path}
                      className="text-primary-foreground/70 hover:text-primary transition-colors inline-block"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <button
                      onClick={() =>
                        toast("Coming Soon", {
                          description: `${link.name} will be available shortly.`,
                        })
                      }
                      className="text-primary-foreground/70 hover:text-primary transition-colors inline-block"
                    >
                      {link.name}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/10 mt-16 pt-8 text-center text-primary-foreground/40 text-sm">
          <p>&copy; {new Date().getFullYear()} Palace Dining. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
