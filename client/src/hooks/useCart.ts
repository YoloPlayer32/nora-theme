import { useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  variant: string;
  color: string;
  image: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

const CART_STORAGE_KEY = 'nora_cart';

export function useCart() {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });
  const [isLoading, setIsLoading] = useState(true);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to load cart:', error);
      }
    }
    setIsLoading(false);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }
  }, [cart, isLoading]);

  const addToCart = (item: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.items.find(
        (i) => i.id === item.id && i.variant === item.variant && i.color === item.color
      );

      let newItems: CartItem[];
      if (existingItem) {
        newItems = prevCart.items.map((i) =>
          i.id === item.id && i.variant === item.variant && i.color === item.color
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      } else {
        newItems = [...prevCart.items, { ...item, quantity }];
      }

      const total = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
      return { items: newItems, total };
    });
  };

  const removeFromCart = (id: string, variant: string, color: string) => {
    setCart((prevCart) => {
      const newItems = prevCart.items.filter(
        (i) => !(i.id === id && i.variant === variant && i.color === color)
      );
      const total = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
      return { items: newItems, total };
    });
  };

  const updateQuantity = (id: string, variant: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id, variant, color);
      return;
    }

    setCart((prevCart) => {
      const newItems = prevCart.items.map((i) =>
        i.id === id && i.variant === variant && i.color === color
          ? { ...i, quantity }
          : i
      );
      const total = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
      return { items: newItems, total };
    });
  };

  const clearCart = () => {
    setCart({ items: [], total: 0 });
  };

  const getItemCount = () => {
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  };

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemCount,
    isLoading,
  };
}
