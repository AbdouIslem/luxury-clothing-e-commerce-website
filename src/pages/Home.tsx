import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Shield, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';

const Home: React.FC = () => {
  const { products } = useShop();
  
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img
            src="https://images.unsplash.com/photo-1550928431-ee0ec6db30d3?auto=format&fit=crop&q=80"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            alt="Hero Background"
          />
        </div>

        <div className="relative z-20 text-center px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-bold tracking-[0.5em] uppercase text-sm mb-4 block">
              Summer Collection 2024
            </span>
            <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter">
              REDEFINE YOUR <br />
              <span className="gold-text-gradient italic">ELEGANCE</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience the fusion of high-street fashion and luxury craftsmanship at Abdou Shop. Exclusive drops every week.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop"
                className="gold-gradient text-black font-black px-10 py-4 rounded-full flex items-center justify-center gap-2 hover:scale-105 transition-transform"
              >
                SHOP COLLECTION <ArrowRight size={20} />
              </Link>
              <Link
                to="/contact"
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold px-10 py-4 rounded-full hover:bg-white/20 transition-all"
              >
                CONTACT US
              </Link>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-[1px] h-20 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <Star className="text-gold" />, title: 'Premium Quality', desc: 'Hand-picked materials for maximum comfort and style.' },
            { icon: <Shield className="text-gold" />, title: 'Secure Payment', desc: 'Safe transactions and Cash on Delivery available.' },
            { icon: <Truck className="text-gold" />, title: 'Fast Shipping', desc: 'Rapid delivery across all 58 provinces in Algeria.' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto border border-gold/20">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold uppercase tracking-wider">{feature.title}</h3>
              <p className="text-white/60 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-black tracking-tight mb-2">NEW ARRIVALS</h2>
              <div className="h-1 w-20 bg-gold" />
            </div>
            <Link to="/shop" className="text-gold font-bold flex items-center gap-2 hover:underline">
              VIEW ALL PRODUCTS <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gold/10 -skew-y-3 origin-right transform scale-110" />
        <div className="max-w-5xl mx-auto relative z-10 bg-black border border-gold/30 p-12 md:p-20 text-center space-y-8 shadow-gold-lg">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
            JOIN THE <span className="text-gold">CLUB</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Subscribe to get 10% OFF your first order and stay updated with our latest drops.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="YOUR EMAIL"
              className="flex-1 bg-white/5 border border-white/20 px-6 py-4 rounded-full focus:border-gold outline-none transition-colors"
            />
            <button className="gold-gradient text-black font-bold px-8 py-4 rounded-full hover:brightness-110 transition-all">
              JOIN NOW
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
