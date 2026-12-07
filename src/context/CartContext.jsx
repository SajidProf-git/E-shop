import React, { createContext, useContext, useState, useMemo } from 'react';
import { productsData } from '../data/products';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Pre-populated sample cart items matching your 06_Cart & 07_Checkout layouts
  const [cartItems, setCartItems] = useState([
    {
      ...productsData[5], // 2019 Smart Laptop
      variant: 'Space Gray',
      quantity: 1,
    },
    {
      ...productsData[2], // Orange Watch 12
      variant: 'Fiery Red',
      quantity: 1,
    },
    {
      ...productsData[7], // LP78245 Smart TV OLED
      variant: 'Jet Black',
      quantity: 2,
    },
    {
      ...productsData[8], // Console Game Stick
      variant: 'White',
      quantity: 2,
    },
    {
      ...productsData[9], // Mini Tablet Pro
      variant: 'Space Gray (With Case)',
      quantity: 1,
    },
  ]);

  const addToCart = (product, quantity = 1, variant = null) => {
    const chosenVariant = variant || (product.variants ? product.variants[0] : 'Standard');
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.variant === chosenVariant
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { ...product, variant: chosenVariant, quantity }];
    });
  };

  const updateQuantity = (id, variant, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.variant === variant
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeFromCart = (id, variant) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.variant === variant))
    );
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        cartCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
