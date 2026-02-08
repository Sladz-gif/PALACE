import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import szechuanDish from '@/assets/szechuan-dish.jpg';
import dimsumDish from '@/assets/dimsum-dish.jpg';

const categories = [
  { id: 'szechuan', name: 'Szechuan', color: 'from-red-600 to-red-900' },
  { id: 'dimsum', name: 'Dim Sum', color: 'from-amber-500 to-amber-800' },
  { id: 'cantonese', name: 'Cantonese', color: 'from-orange-500 to-orange-800' },
  { id: 'signature', name: 'Signature', color: 'from-rose-500 to-rose-900' },
];

const menuItems = {
  szechuan: [
    { name: 'Kung Pao Dragon', description: 'Wok-tossed chicken with Szechuan peppercorns', price: '₵320', spicy: true },
    { name: 'Mapo Tofu Imperial', description: 'Silken tofu in fiery chili bean sauce', price: '₵260', spicy: true },
    { name: 'Dan Dan Noodles', description: 'Hand-pulled noodles with minced pork', price: '₵240', spicy: true },
    { name: 'Twice Cooked Pork', description: 'Heritage pork belly with leek & peppers', price: '₵340', spicy: false },
  ],
  dimsum: [
    { name: 'Xiao Long Bao', description: 'Shanghai soup dumplings, 6 pieces', price: '₵180', spicy: false },
    { name: 'Crystal Har Gow', description: 'Translucent shrimp dumplings', price: '₵160', spicy: false },
    { name: 'Char Siu Bao', description: 'Fluffy BBQ pork buns', price: '₵140', spicy: false },
    { name: 'Siu Mai Royale', description: 'Premium pork & shrimp dumplings', price: '₵160', spicy: false },
  ],
  cantonese: [
    { name: 'Peking Duck', description: 'Whole roasted duck, tableside carving', price: '₵880', spicy: false },
    { name: 'Steamed Sea Bass', description: 'Whole fish with ginger & scallion', price: '₵560', spicy: false },
    { name: 'Crispy Suckling Pig', description: 'Golden crackling with plum sauce', price: '₵980', spicy: false },
    { name: 'Wonton Soup', description: 'Handmade wontons in golden broth', price: '₵220', spicy: false },
  ],
  signature: [
    { name: 'Emperor\'s Feast', description: '8-course tasting menu for two', price: '₵1,880', spicy: false },
    { name: 'Golden Phoenix', description: 'Crispy chicken with gold leaf', price: '₵680', spicy: false },
    { name: 'Dragon Fire Lobster', description: 'Whole lobster in XO sauce', price: '₵1,280', spicy: true },
    { name: 'Jade Garden', description: 'Seasonal vegetables with truffle', price: '₵420', spicy: false },
  ],
};

type Props = {
  compact?: boolean;
};

const MenuSection = ({ compact = false }: Props) => {
  const [activeCategory, setActiveCategory] = useState('szechuan');

  const getCategoryImage = () => {
    switch (activeCategory) {
      case 'szechuan':
        return szechuanDish;
      case 'dimsum':
        return dimsumDish;
      default:
        return szechuanDish;
    }
  };

  return (
    <section
      id="menu"
      className={`${compact ? 'py-16' : 'py-24'} bg-background relative overflow-hidden`}
    >
      {/* Background gradient based on category */}
      <div
        className={`absolute inset-0 opacity-5 transition-all duration-700 bg-gradient-to-br ${
          categories.find((c) => c.id === activeCategory)?.color || 'from-red-600 to-red-900'
        }`}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-medium tracking-[0.3em] uppercase text-sm mb-3">
            {compact ? 'Featured Dishes' : 'Our Cuisine'}
          </p>
          <h2
            className={`font-serif font-bold text-foreground mb-4 ${
              compact ? 'text-3xl md:text-4xl' : 'text-4xl md:text-5xl lg:text-6xl'
            }`}
          >
            {compact ? 'A Taste of the Menu' : 'The Scroll of Flavors'}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Each dish is crafted with centuries of culinary wisdom, using the finest ingredients
          </p>
        </div>

        {/* Category Tabs */}
        {!compact && (
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-8 py-3 rounded-full font-medium text-sm tracking-wide transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground shadow-glow'
                    : 'bg-secondary text-secondary-foreground hover:bg-primary/10'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        )}

        {/* Menu Grid */}
        <div className={`grid lg:grid-cols-2 gap-12 items-start`}>
          {/* Menu Items */}
          <div className="space-y-4">
            {(compact
              ? menuItems[activeCategory as keyof typeof menuItems].slice(0, 3)
              : menuItems[activeCategory as keyof typeof menuItems]
            ).map((item, index) => (
              <div
                key={item.name}
                className="group bg-card rounded-xl p-6 shadow-card fire-glow border border-transparent hover:border-primary/20 transition-all duration-300"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    {item.spicy && (
                      <span className="text-primary text-lg">🌶️</span>
                    )}
                  </div>
                  <span className="text-primary font-semibold text-lg">{item.price}</span>
                </div>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}

            {compact && (
              <div className="pt-4 text-center">
                <Button variant="hero" size="lg" asChild>
                  <Link to="/menu">View Full Menu</Link>
                </Button>
              </div>
            )}
          </div>

          {/* Featured Image */}
          <div className={`${compact ? 'relative' : 'hidden lg:block relative'}`}>
            <div className={`${compact ? '' : 'sticky top-32'}`}>
              <div className="relative animate-float">
                <img
                  src={getCategoryImage()}
                  alt={`${activeCategory} dishes`}
                  className="w-full rounded-2xl shadow-2xl transition-all duration-500"
                />
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-2xl shadow-fire opacity-30 pointer-events-none" />
                {/* Decorative elements */}
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
