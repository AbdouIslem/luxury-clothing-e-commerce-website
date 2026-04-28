import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Package, Users, ShoppingCart, DollarSign, Search, Clock, Plus, Trash2, Edit2, X, Image as ImageIcon } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../data/products';

const Admin: React.FC = () => {
  const { user, orders, products, addProduct, updateProduct, deleteProduct } = useShop();
  const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    price: 6000,
    image: '',
    category: '',
    sizes: ['S', 'M', 'L', 'XL'],
    description: '',
  });

  if (!user?.isAdmin) {
    return <Navigate to="/login" />;
  }

  const filteredOrders = orders.filter(
    (o) =>
      o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.phone.includes(searchTerm) ||
      o.id.includes(searchTerm)
  );

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        sizes: product.sizes,
        description: product.description || '',
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        price: 6000,
        image: '',
        category: '',
        sizes: ['S', 'M', 'L', 'XL'],
        description: '',
      });
    }
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct({ ...formData, id: editingProduct.id });
    } else {
      addProduct(formData);
    }
    setIsModalOpen(false);
  };

  const toggleSize = (size: string) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  return (
    <div className="pt-32 pb-20 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h1 className="text-4xl font-black tracking-tighter uppercase">Admin Dashboard</h1>
            <p className="text-white/60">Manage your luxury fashion store.</p>
          </div>
          
          <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'orders' ? 'bg-gold text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              Orders
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'products' ? 'bg-gold text-black' : 'text-white/60 hover:text-white'
              }`}
            >
              Products
            </button>
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Revenue', value: `${totalRevenue.toLocaleString()} DZD`, icon: <DollarSign />, color: 'text-green-500' },
            { label: 'Total Orders', value: orders.length, icon: <ShoppingCart />, color: 'text-gold' },
            { label: 'Total Customers', value: new Set(orders.map(o => o.phone)).size, icon: <Users />, color: 'text-blue-500' },
            { label: 'Active Products', value: products.length, icon: <Package />, color: 'text-purple-500' },
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-lg space-y-2">
              <div className={`p-2 w-fit rounded-md bg-white/5 ${stat.color}`}>
                {stat.icon}
              </div>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-black">{stat.value}</h3>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input
              type="text"
              placeholder={activeTab === 'orders' ? "Search orders..." : "Search products..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/20 pl-12 pr-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
            />
          </div>
          {activeTab === 'products' && (
            <button
              onClick={() => handleOpenModal()}
              className="w-full md:w-auto bg-green-600 text-white px-6 py-3 rounded-md font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-all"
            >
              <Plus size={20} /> ADD NEW PRODUCT
            </button>
          )}
        </div>

        {/* Dynamic Content */}
        {activeTab === 'orders' ? (
          <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <h2 className="font-bold uppercase tracking-widest">Recent Orders</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-xs uppercase tracking-widest text-white/40 bg-white/5">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Products</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4 font-mono text-gold text-xs">#{order.id}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold">{order.customerName}</span>
                          <span className="text-xs text-white/40">{order.phone}</span>
                          <span className="text-[10px] text-white/20">{order.address}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-xs space-y-1">
                          {order.items.map((item, i) => (
                            <div key={i}>{item.name} ({item.selectedSize}) × {item.quantity}</div>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold">{order.total.toLocaleString()} DZD</td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-tighter px-2 py-1 rounded bg-yellow-500/10 text-yellow-500 w-fit">
                          <Clock size={10} /> Pending
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-white/40">
                        {new Date(order.date).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white/5 border border-white/10 rounded-lg overflow-hidden flex flex-col">
                <div className="aspect-video relative overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 flex gap-2">
                    <button
                      onClick={() => handleOpenModal(product)}
                      className="p-2 bg-gold text-black rounded-full hover:scale-110 transition-transform"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to delete this product?')) {
                          deleteProduct(product.id);
                        }
                      }}
                      className="p-2 bg-red-600 text-white rounded-full hover:scale-110 transition-transform"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gold font-bold">{product.category}</span>
                    <h3 className="text-lg font-bold">{product.name}</h3>
                    <p className="text-white/40 text-sm">{product.price.toLocaleString()} DZD</p>
                  </div>
                  <div className="flex gap-1">
                    {product.sizes.map(s => (
                      <span key={s} className="text-[10px] border border-white/20 px-2 py-1 rounded">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-black border border-gold/30 rounded-2xl overflow-hidden shadow-gold"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h2 className="text-xl font-bold uppercase tracking-widest text-gold">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:text-gold transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Product Name</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Luxury Silk Shirt"
                      className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Price (DZD)</label>
                    <input
                      required
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                      className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Category</label>
                    <input
                      required
                      type="text"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      placeholder="e.g. Shirts"
                      className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Image URL</label>
                    <div className="relative">
                      <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                      <input
                        required
                        type="text"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        placeholder="https://..."
                        className="w-full bg-white/5 border border-white/20 pl-12 pr-4 py-3 rounded-md focus:border-gold outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the product details, fabric, and style..."
                    rows={3}
                    className="w-full bg-white/5 border border-white/20 px-4 py-3 rounded-md focus:border-gold outline-none transition-colors resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Available Sizes</label>
                  <div className="flex gap-4">
                    {['S', 'M', 'L', 'XL'].map(size => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => toggleSize(size)}
                        className={`w-12 h-12 flex items-center justify-center font-bold rounded border transition-all ${
                          formData.sizes.includes(size)
                            ? 'bg-gold border-gold text-black'
                            : 'border-white/20 text-white/40 hover:border-gold/50'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full gold-gradient text-black font-black py-4 rounded-md hover:brightness-110 transition-all shadow-gold uppercase tracking-[0.2em]"
                  >
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Admin;
