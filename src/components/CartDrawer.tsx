import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';

const CartDrawer: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, user } = useShop();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = user?.isLoggedIn ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-black border-l border-gold/20 z-[70] flex flex-col shadow-2xl"
          >
            <div className="p-6 border-b border-gold/10 flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-widest text-gold uppercase">Your Cart</h2>
              <button onClick={onClose} className="p-2 hover:text-gold transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-white/40 space-y-4">
                  <ShoppingBag size={64} strokeWidth={1} />
                  <p className="text-lg">Your cart is empty</p>
                  <button
                    onClick={onClose}
                    className="text-gold border border-gold px-8 py-2 rounded-full hover:bg-gold hover:text-black transition-all"
                  >
                    CONTINUE SHOPPING
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 group">
                    <div className="w-24 h-32 flex-shrink-0 bg-white/5 border border-gold/10">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-medium text-white group-hover:text-gold transition-colors">{item.name}</h4>
                          <button
                            onClick={() => removeFromCart(item.id, item.selectedSize)}
                            className="text-white/40 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-xs text-white/60 mt-1 uppercase tracking-tighter">Size: {item.selectedSize}</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-white/20 rounded-md">
                          <button
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                            className="p-1 hover:text-gold transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                            className="p-1 hover:text-gold transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <p className="text-gold font-bold">{(item.price * item.quantity).toLocaleString()} DZD</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-gold/10 space-y-4 bg-white/5">
                <div className="space-y-2">
                  <div className="flex justify-between text-white/60">
                    <span>Subtotal</span>
                    <span>{subtotal.toLocaleString()} DZD</span>
                  </div>
                  {user?.isLoggedIn && (
                    <div className="flex justify-between text-green-500">
                      <span>Discount (10% OFF)</span>
                      <span>-{discount.toLocaleString()} DZD</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xl font-bold text-gold">
                    <span>Total</span>
                    <span>{total.toLocaleString()} DZD</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    navigate('/checkout');
                  }}
                  className="w-full gold-gradient text-black font-black py-4 rounded-md hover:brightness-110 transition-all shadow-gold"
                >
                  PROCEED TO CHECKOUT
                </button>
                
                {!user?.isLoggedIn && (
                  <p className="text-[10px] text-center text-white/40 uppercase tracking-widest">
                    Log in to get <span className="text-gold">10% discount</span> on your order
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
