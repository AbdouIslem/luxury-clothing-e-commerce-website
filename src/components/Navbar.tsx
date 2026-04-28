import React, { useState } from 'react';
import { ShoppingCart, User, Search, Menu, X, LogOut, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC<{ onCartOpen: () => void }> = ({ onCartOpen }) => {
  const { user, logout, cart } = useShop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-lg border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex flex-col items-center">
          <span className="text-2xl font-bold tracking-[0.2em] text-gold">ABDOU SHOP</span>
          <span className="text-[10px] tracking-[0.5em] text-gold/60 -mt-1 uppercase">Luxury Fashion</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <Link to="/shop" className="hover:text-gold transition-colors">Collection</Link>
          <Link to="/contact" className="hover:text-gold transition-colors">Contact</Link>
          {user?.isAdmin && (
            <Link to="/admin" className="text-gold flex items-center gap-1 hover:brightness-110">
              <ShieldCheck size={16} /> Admin
            </Link>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:text-gold transition-colors hidden sm:block">
            <Search size={20} />
          </button>
          
          <div className="relative">
            <button onClick={onCartOpen} className="p-2 hover:text-gold transition-colors">
              <ShoppingCart size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 bg-gold text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>

          {user?.isLoggedIn ? (
            <div className="flex items-center gap-4">
              <span className="text-xs text-gold/80 hidden lg:block">Welcome, {user.name}</span>
              <button onClick={logout} className="p-2 hover:text-red-500 transition-colors">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="p-2 hover:text-gold transition-colors">
              <User size={20} />
            </Link>
          )}

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-0 z-50 bg-black flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMenuOpen(false)} className="p-2 text-gold">
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8 mt-12 text-2xl font-bold tracking-widest uppercase items-center">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-gold">Home</Link>
              <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="hover:text-gold">Collection</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="hover:text-gold">Contact</Link>
              {user?.isAdmin && (
                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-gold">Admin Panel</Link>
              )}
              {user?.isLoggedIn ? (
                <button onClick={() => { logout(); setIsMenuOpen(false); }} className="text-red-500">Logout</button>
              ) : (
                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-gold border border-gold px-8 py-2 rounded-full">Login</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
