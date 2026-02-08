import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import greatHall from '@/assets/great-hall.jpg';
import heroDish from '@/assets/hero-dish.jpg';
import szechuanDish from '@/assets/szechuan-dish.jpg';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <div className="pt-24 pb-12 bg-black">
          <div className="container mx-auto px-6 text-center">
            <h1 className="font-serif text-5xl md:text-6xl text-primary-foreground font-bold mb-4">Our Story</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A legacy of culinary excellence
            </p>
          </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
                <div className="relative">
                     <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
                    <img src={greatHall} alt="Restaurant Interior" className="rounded-xl shadow-xl relative z-10 w-full" />
                </div>
                <div>
                    <h2 className="font-serif text-4xl font-bold text-foreground mb-6">A Timeless Tradition</h2>
                    <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                        Founded in 2024, Crimson Silk Palace was born from a passion to bring the authentic flavors of Imperial China to the modern world. Our journey began with a simple philosophy: to honor the centuries-old traditions of Chinese culinary art while embracing contemporary innovation.
                    </p>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                        Every detail, from our hand-carved wooden screens to our porcelain dinnerware, has been carefully selected to transport you to an era of elegance and refinement.
                    </p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="md:order-2 relative">
                    <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-red-500/10 rounded-full blur-3xl" />
                    <img src={heroDish} alt="Chef cooking" className="rounded-xl shadow-xl relative z-10 w-full" />
                </div>
                <div className="md:order-1">
                    <h2 className="font-serif text-4xl font-bold text-foreground mb-6">Culinary Mastery</h2>
                    <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                        Our kitchen is led by Master Chef Liu, who brings over 30 years of experience from the most prestigious kitchens in Chengdu and Hong Kong. With a deep respect for ingredients, we source only the finest seasonal produce, sustainable seafood, and premium spices.
                    </p>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                        We believe that food is more than sustenance; it is a bridge between cultures, a celebration of life, and a work of art.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
             <h2 className="font-serif text-3xl font-bold text-center text-foreground mb-12">The Palace Experience</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <img src={szechuanDish} alt="Detail 1" className="rounded-lg shadow-md hover:scale-105 transition-transform duration-500" />
                <img src={greatHall} alt="Detail 2" className="rounded-lg shadow-md hover:scale-105 transition-transform duration-500" />
                <img src={heroDish} alt="Detail 3" className="rounded-lg shadow-md hover:scale-105 transition-transform duration-500" />
             </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
