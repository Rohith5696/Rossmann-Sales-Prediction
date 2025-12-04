import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('fd_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const fetchItems = async () => {
    try {
      const res = await api.get('/items');
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchOrders = async () => {
    if (!user) return;
    try {
      const res = await api.get('/orders/my', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchItems();
    const interval = setInterval(fetchItems, 15000); // simple "real-time" update
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('fd_user', JSON.stringify(user));
      fetchOrders();
    } else {
      localStorage.removeItem('fd_user');
    }
  }, [user]);

  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((c) => c._id === item._id);
      if (exists) {
        return prev.map((c) =>
          c._id === item._id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateCartQty = (id, qty) => {
    setCart((prev) =>
      prev
        .map((c) => (c._id === id ? { ...c, quantity: qty } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const placeOrder = async () => {
    if (!user || !cart.length) return;
    try {
      const payload = {
        items: cart.map((c) => ({ itemId: c._id, quantity: c.quantity }))
      };
      const res = await api.post('/orders', payload, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setOrders((prev) => [res.data, ...prev]);
      clearCart();
    } catch (err) {
      console.error(err);
    }
  };

  const value = {
    user,
    setUser,
    items,
    cart,
    orders,
    addToCart,
    updateCartQty,
    clearCart,
    placeOrder,
    fetchOrders
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
