import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { motion } from 'framer-motion';
import { ChevronRight, CreditCard, Truck, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Checkout: React.FC = () => {
  const { cart, placeOrder, user } = useShop();
  const navigate = useNavigate();
  const [isOrdered, setIsOrdered] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    address: '',
    paymentMethod: 'Cash on Delivery',
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = user?.isLoggedIn ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    placeOrder(formData);
    setIsOrdered(true);
    setTimeout(() => {
      navigate('/');
    }, 5000);
  };

  if (isOrdered) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-black border border-gold/30 p-12 text-center space-y-6 shadow-gold"
        >
          <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={48} className="text-black" />
          </div>
          <h2 className="text-3xl font-black text-gold uppercase tracking-tighter">Order Confirmed!</h2>
          <p className="text-white/60">
            Thank you, <span className="text-white font-bold">{formData.customerName}</span>. Your order from Abdou Shop is being processed. We will contact you at <span className="text-white font-bold">{formData.phone}</span> shortly.
          </p>
          <div className="pt-4">
            <button
              onClick={() => navigate('/')}
              className="gold-gradient text-black font-bold px-8 py-3 rounded-full hover:scale-105 transition-transform"
            >
              BACK TO HOME
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <header>
            <h1 className="text-4xl font-black uppercase tracking-tighter">Secure Checkout</h1>
            <p className="text-white/60">Complete your order details below.</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gold/80">Full Name</label>
                <input
                  required
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  placeholder="Abdou Larbi"
                  className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gold/80">Phone Number</label>
                <input
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="0558887191"
                  className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gold/80">Full Address</label>
              <textarea
                required
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Street name, City, Province"
                className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded-md focus:border-gold outline-none transition-colors resize-none"
              />
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-gold/80">Payment Method</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <input
                    type="radio"
                    name="payment"
                    id="cod"
                    checked={formData.paymentMethod === 'Cash on Delivery'}
                    onChange={() => setFormData({ ...formData, paymentMethod: 'Cash on Delivery' })}
                    className="peer hidden"
                  />
                  <label
                    htmlFor="cod"
                    className="flex items-center gap-3 p-4 border border-white/20 rounded-md cursor-pointer hover:border-gold/50 peer-checked:border-gold peer-checked:bg-gold/10 transition-all"
                  >
                    <Truck size={20} className="text-gold" />
                    <span className="font-bold">Cash on Delivery</span>
                  </label>
                </div>
                <div className="relative">
                  <input
                    type="radio"
                    name="payment"
                    id="card"
                    disabled
                    className="peer hidden"
                  />
                  <label
                    className="flex items-center gap-3 p-4 border border-white/10 rounded-md opacity-50 cursor-not-allowed"
                  >
                    <CreditCard size={20} />
                    <span className="font-bold">Credit Card (Soon)</span>
                  </label>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={cart.length === 0}
              className="w-full gold-gradient text-black font-black py-4 rounded-md hover:brightness-110 transition-all disabled:opacity-50"
            >
              CONFIRM ORDER - {total.toLocaleString()} DZD
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-white/5 border border-gold/20 p-8 rounded-lg space-y-8 h-fit">
          <h2 className="text-xl font-bold uppercase tracking-widest">Order Summary</h2>
          
          <div className="space-y-6 max-h-96 overflow-y-auto pr-2">
            {cart.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                <img src={item.image} alt={item.name} className="w-16 h-20 object-cover rounded border border-white/10" />
                <div className="flex-1">
                  <div className="flex justify-between font-bold">
                    <span>{item.name}</span>
                    <span>{(item.price * item.quantity).toLocaleString()} DZD</span>
                  </div>
                  <p className="text-xs text-white/40 uppercase tracking-tighter">Size: {item.selectedSize} × {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10 space-y-4">
            <div className="flex justify-between text-white/60">
              <span>Subtotal</span>
              <span>{subtotal.toLocaleString()} DZD</span>
            </div>
            {user?.isLoggedIn && (
              <div className="flex justify-between text-green-500">
                <span>Loyalty Discount (10% OFF)</span>
                <span>-{discount.toLocaleString()} DZD</span>
              </div>
            )}
            <div className="flex justify-between text-2xl font-black text-gold">
              <span>Grand Total</span>
              <span>{total.toLocaleString()} DZD</span>
            </div>
          </div>

          <div className="bg-gold/10 p-4 border border-gold/20 rounded-md">
            <p className="text-[10px] text-gold font-bold uppercase tracking-widest flex items-center gap-2">
              <ChevronRight size={12} /> Fast Delivery Across Algeria
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
