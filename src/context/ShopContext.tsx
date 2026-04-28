import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, products as initialProducts } from '../data/products';

interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: CartItem[];
  total: number;
  paymentMethod: string;
  status: 'pending' | 'completed';
  date: string;
}

interface ShopContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  cart: CartItem[];
  addToCart: (product: Product, size: string) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  user: { isLoggedIn: boolean; isAdmin: boolean; name?: string } | null;
  login: (name: string, isAdmin?: boolean) => void;
  logout: () => void;
  orders: Order[];
  placeOrder: (orderDetails: Omit<Order, 'id' | 'status' | 'date' | 'items' | 'total'>) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('abdoushop_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('abdoushop_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState<{ isLoggedIn: boolean; isAdmin: boolean; name?: string } | null>(() => {
    const saved = localStorage.getItem('abdoushop_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('abdoushop_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('abdoushop_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('abdoushop_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('abdoushop_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('abdoushop_orders', JSON.stringify(orders));
  }, [orders]);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Math.random().toString(36).substr(2, 9),
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const addToCart = (product: Product, size: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size }];
    });
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.id === productId && item.selectedSize === size)));
  };

  const updateQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId && item.selectedSize === size ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const login = (name: string, isAdmin = false) => {
    setUser({ isLoggedIn: true, isAdmin, name });
  };

  const logout = () => {
    setUser(null);
  };

  const placeOrder = (orderDetails: Omit<Order, 'id' | 'status' | 'date' | 'items' | 'total'>) => {
    const discount = user?.isLoggedIn ? 0.9 : 1;
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * discount;
    
    const newOrder: Order = {
      ...orderDetails,
      id: Math.random().toString(36).substr(2, 9),
      items: [...cart],
      total,
      status: 'pending',
      date: new Date().toISOString(),
    };
    
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        user,
        login,
        logout,
        orders,
        placeOrder,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used within ShopProvider');
  return context;
};
