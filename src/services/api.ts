import { Product } from '../data/products';

// This is a mock API service that currently uses localStorage
// In a real production app, these would be fetch/axios calls to your Node.js/Express backend
// const API_URL = '/api';

export const productApi = {
  getAll: async (): Promise<Product[]> => {
    // Simulated GET /products
    const saved = localStorage.getItem('abdoushop_products');
    return saved ? JSON.parse(saved) : [];
  },

  create: async (product: Omit<Product, 'id'>): Promise<Product> => {
    // Simulated POST /products
    const newProduct = { ...product, id: Math.random().toString(36).substr(2, 9) };
    const products = await productApi.getAll();
    localStorage.setItem('abdoushop_products', JSON.stringify([...products, newProduct]));
    return newProduct;
  },

  update: async (product: Product): Promise<Product> => {
    // Simulated PUT /products/:id
    const products = await productApi.getAll();
    const updated = products.map(p => p.id === product.id ? product : p);
    localStorage.setItem('abdoushop_products', JSON.stringify(updated));
    return product;
  },

  delete: async (id: string): Promise<void> => {
    // Simulated DELETE /products/:id
    const products = await productApi.getAll();
    const filtered = products.filter(p => p.id !== id);
    localStorage.setItem('abdoushop_products', JSON.stringify(filtered));
  }
};

export const orderApi = {
  getAll: async () => {
    const saved = localStorage.getItem('abdoushop_orders');
    return saved ? JSON.parse(saved) : [];
  },
  
  create: async (order: any) => {
    const orders = await orderApi.getAll();
    const newOrder = { ...order, id: Math.random().toString(36).substr(2, 9) };
    localStorage.setItem('abdoushop_orders', JSON.stringify([newOrder, ...orders]));
    return newOrder;
  }
};
