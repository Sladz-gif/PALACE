import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import szechuanDish from '@/assets/szechuan-dish.jpg';
import dimsumDish from '@/assets/dimsum-dish.jpg';
import heroDish from '@/assets/hero-dish.jpg';
import privateRoom from '@/assets/private-room.jpg';
import greatHall from '@/assets/great-hall.jpg';

const categories = [
  { id: 'szechuan', name: 'Szechuan', color: 'from-red-600 to-red-900' },
  { id: 'dimsum', name: 'Dim Sum', color: 'from-amber-500 to-amber-800' },
  { id: 'cantonese', name: 'Cantonese', color: 'from-orange-500 to-orange-800' },
  { id: 'signature', name: 'Signature', color: 'from-rose-500 to-rose-900' },
];

const menuItems = {
  szechuan: [
    { name: 'Kung Pao Dragon', description: 'Wok-tossed chicken with Szechuan peppercorns', price: '₵320', spicy: true, image: szechuanDish },
    { name: 'Mapo Tofu Imperial', description: 'Silken tofu in fiery chili bean sauce', price: '₵260', spicy: true, image: heroDish },
    { name: 'Dan Dan Noodles', description: 'Hand-pulled noodles with minced pork', price: '₵240', spicy: true, image: dimsumDish },
    { name: 'Twice Cooked Pork', description: 'Heritage pork belly with leek & peppers', price: '₵340', spicy: false, image: privateRoom },
  ],
  dimsum: [
    { name: 'Xiao Long Bao', description: 'Shanghai soup dumplings, 6 pieces', price: '₵180', spicy: false, image: dimsumDish },
    { name: 'Crystal Har Gow', description: 'Translucent shrimp dumplings', price: '₵160', spicy: false, image: szechuanDish },
    { name: 'Char Siu Bao', description: 'Fluffy BBQ pork buns', price: '₵140', spicy: false, image: heroDish },
    { name: 'Siu Mai Royale', description: 'Premium pork & shrimp dumplings', price: '₵160', spicy: false, image: greatHall },
  ],
  cantonese: [
    { name: 'Peking Duck', description: 'Whole roasted duck, tableside carving', price: '₵880', spicy: false, image: heroDish },
    { name: 'Steamed Sea Bass', description: 'Whole fish with ginger & scallion', price: '₵560', spicy: false, image: szechuanDish },
    { name: 'Crispy Suckling Pig', description: 'Golden crackling with plum sauce', price: '₵980', spicy: false, image: dimsumDish },
    { name: 'Wonton Soup', description: 'Handmade wontons in golden broth', price: '₵220', spicy: false, image: privateRoom },
  ],
  signature: [
    { name: 'Emperor\'s Feast', description: '8-course tasting menu for two', price: '₵1,880', spicy: false, image: greatHall },
    { name: 'Golden Phoenix', description: 'Crispy chicken with gold leaf', price: '₵680', spicy: false, image: heroDish },
    { name: 'Dragon Fire Lobster', description: 'Whole lobster in XO sauce', price: '₵1,280', spicy: true, image: szechuanDish },
    { name: 'Jade Garden', description: 'Seasonal vegetables with truffle', price: '₵420', spicy: false, image: dimsumDish },
  ],
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('szechuan');

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-24 pb-12 bg-black">
          <div className="container mx-auto px-6 text-center">
            <h1 className="font-serif text-5xl md:text-6xl text-primary-foreground font-bold mb-4">Our Menu</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A culinary journey through the provinces of China
            </p>
          </div>
      </div>

      <section className="py-12 relative overflow-hidden">
        {/* Background gradient based on category */}
        <div
          className={`absolute inset-0 opacity-5 transition-all duration-700 bg-gradient-to-br ${
            categories.find((c) => c.id === activeCategory)?.color || 'from-red-600 to-red-900'
          }`}
        />

        <div className="container mx-auto px-6 relative z-10">
          {/* Category Tabs */}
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

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {menuItems[activeCategory as keyof typeof menuItems].map((item) => (
              <div
                key={item.name}
                className="group bg-card rounded-xl overflow-hidden shadow-card fire-glow border border-transparent hover:border-primary/20 transition-all duration-300 flex flex-col md:flex-row"
              >
                 <div className="w-full md:w-48 h-48 md:h-auto shrink-0 relative overflow-hidden">
                    <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                 </div>
                 <div className="p-6 flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                            {item.name}
                        </h3>
                        <span className="font-serif text-lg font-bold text-primary">{item.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{item.description}</p>
                    {item.spicy && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-red-500 uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                            Spicy
                        </span>
                    )}
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Menu;
