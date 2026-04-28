import React from 'react';
import { Mail, Phone, MapPin, Share2, MessageSquare, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  const whatsappUrl = `https://wa.me/213558887191?text=${encodeURIComponent("Hello, I want to order from Abdou Shop")}`;

  return (
    <footer className="bg-black border-t border-gold/20 pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex flex-col">
            <span className="text-3xl font-black tracking-[0.2em] text-gold">ABDOU SHOP</span>
            <span className="text-[10px] tracking-[0.6em] text-gold/60 uppercase">Elegance Defined</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Discover the pinnacle of luxury streetwear and designer sets. We bring you the most exclusive fashion from around the globe, curated for the modern individual.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold hover:text-black transition-all">
              <Share2 size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold hover:text-black transition-all">
              <MessageSquare size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold hover:text-black transition-all">
              <Globe size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-gold font-bold uppercase tracking-widest mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="/" className="hover:text-gold transition-colors">Home</a></li>
            <li><a href="/shop" className="hover:text-gold transition-colors">Collection</a></li>
            <li><a href="/contact" className="hover:text-gold transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-bold uppercase tracking-widest mb-6">Customer Service</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="#" className="hover:text-gold transition-colors">Size Guide</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">Return & Exchange</a></li>
            <li><a href="#" className="hover:text-gold transition-colors">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-bold uppercase tracking-widest mb-6">Contact Info</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-gold shrink-0" />
              <span>Algiers, Algeria</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-gold shrink-0" />
              <a href={whatsappUrl} className="hover:text-gold transition-colors">0558887191</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-gold shrink-0" />
              <a href="mailto:larbi6526@gmail.com" className="hover:text-gold transition-colors">larbi6526@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-10 border-t border-gold/10 text-center">
        <p className="text-white/40 text-[10px] uppercase tracking-[0.3em]">
          &copy; {new Date().getFullYear()} ABDOU SHOP. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
