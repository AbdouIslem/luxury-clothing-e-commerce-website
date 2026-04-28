import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, User } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useShop();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdminLogin, setIsAdminLogin] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAdminLogin) {
      // Admin Credentials updated as requested
      if (email === 'larbi6526@gmail.com' && password === '0000') {
        login('Admin', true);
        navigate('/admin');
      } else {
        alert('Incorrect admin credentials');
      }
    } else {
      login(email.split('@')[0], false);
      navigate('/');
    }
  };

  return (
    <div className="pt-32 pb-20 px-4 min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white/5 border border-gold/20 p-8 rounded-lg space-y-8"
      >
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-black uppercase tracking-tighter">
            {isAdminLogin ? 'Admin Access' : 'Customer Login'}
          </h1>
          <p className="text-white/40 text-sm">
            {isAdminLogin ? 'Enter your credentials to access dashboard' : 'Log in to get 10% OFF on all items'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gold/80">
              {isAdminLogin ? 'Email Address' : 'Name'}
            </label>
            <div className="relative">
              <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                required
                type={isAdminLogin ? "email" : "text"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isAdminLogin ? "larbi6526@gmail.com" : "Enter your name"}
                className="w-full bg-black border border-white/20 pl-12 pr-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
              />
            </div>
          </div>

          {isAdminLogin && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gold/80">Admin Password</label>
              <div className="relative">
                <Shield size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black border border-white/20 pl-12 pr-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full gold-gradient text-black font-black py-4 rounded-md hover:brightness-110 transition-all shadow-gold"
          >
            {isAdminLogin ? 'AUTHENTICATE' : 'LOGIN & GET DISCOUNT'}
          </button>
        </form>

        <div className="text-center">
          <button
            onClick={() => setIsAdminLogin(!isAdminLogin)}
            className="text-white/40 text-xs hover:text-gold transition-colors uppercase tracking-[0.2em]"
          >
            {isAdminLogin ? 'Switch to Customer Login' : 'Owner / Admin Access'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
