import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../data/products';
import { useShop } from '../context/ShopContext';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useShop();
  const [selectedSize, setSelectedSize] = useState('M');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white/5 border border-gold/10 overflow-hidden"
    >
      <div className="aspect-[3/4] overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button className="bg-gold text-black p-3 rounded-full hover:scale-110 transition-transform">
            <Eye size={20} />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div>
          <h3 className="text-lg font-semibold tracking-wide text-white group-hover:text-gold transition-colors">
            {product.name}
          </h3>
          <p className="text-gold font-bold mt-1">6,000 DZD</p>
        </div>

        <div className="flex gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`w-8 h-8 text-[10px] border flex items-center justify-center transition-all ${
                selectedSize === size
                  ? 'bg-gold border-gold text-black'
                  : 'border-white/20 text-white/60 hover:border-gold hover:text-gold'
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        <button
          onClick={() => addToCart(product, selectedSize)}
          className="w-full gold-gradient text-black font-bold py-3 flex items-center justify-center gap-2 hover:brightness-110 transition-all active:scale-95"
        >
          <ShoppingBag size={18} />
          ADD TO CART
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
