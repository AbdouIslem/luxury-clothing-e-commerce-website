import React from 'react';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  const whatsappUrl = `https://wa.me/213558887191?text=${encodeURIComponent("Hello, I want to order from Abdou Shop")}`;

  return (
    <div className="pt-32 pb-20 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <header className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">Get In Touch</h1>
            <p className="text-white/60 text-lg">
              Have questions about our collection or your order? Our team is here to help you.
            </p>
          </header>

          <div className="space-y-6">
            <a
              href={whatsappUrl}
              className="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-xl hover:border-gold/50 transition-all group"
            >
              <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                <MessageCircle size={28} />
              </div>
              <div>
                <h3 className="font-bold text-lg">WhatsApp Us</h3>
                <p className="text-white/40">Immediate response during business hours.</p>
                <p className="text-gold font-bold mt-1">0558887191</p>
              </div>
            </a>

            <div className="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-xl">
              <div className="w-14 h-14 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                <Mail size={28} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Email Support</h3>
                <p className="text-white/40">We typically reply within 24 hours.</p>
                <p className="text-gold font-bold mt-1">larbi6526@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-xl">
              <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Our Location</h3>
                <p className="text-white/40">Visit our flagship showroom.</p>
                <p className="text-white font-bold mt-1">Algiers, Algeria</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/5 border border-gold/20 p-8 rounded-2xl"
        >
          <h2 className="text-2xl font-bold mb-8 uppercase tracking-widest">Send us a Message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Your Name</label>
                <input
                  type="text"
                  className="w-full bg-black border border-white/10 px-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email Address</label>
                <input
                  type="email"
                  className="w-full bg-black border border-white/10 px-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40">Subject</label>
              <input
                type="text"
                className="w-full bg-black border border-white/10 px-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/40">Message</label>
              <textarea
                rows={5}
                className="w-full bg-black border border-white/10 px-4 py-3 rounded-md focus:border-gold outline-none transition-colors resize-none"
              />
            </div>
            <button className="w-full gold-gradient text-black font-black py-4 rounded-md hover:brightness-110 transition-all">
              SEND MESSAGE
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
