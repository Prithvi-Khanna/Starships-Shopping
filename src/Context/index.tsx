import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  CartContextType,
  CartItem,
  MAX_PER_ITEM,
  Starship,
  STORAGE_KEY,
} from '../Constants';
import { creditsToAED } from '../Utils';

const initialState: CartContextType = {
  itemsInCart: [],
  addToCart: () => undefined,
  removeFromCart: () => undefined,
  setQuantity: () => undefined,
  clearCart: () => undefined,
  totalQuantity: 0,
  subtotalAED: 0,
};

const CartContext = createContext<CartContextType>(initialState);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [itemsInCart, setItemsInCart] = useState<CartItem[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then(saved => {
      if (saved) setItemsInCart(JSON.parse(saved));
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(itemsInCart));
  }, [itemsInCart]);

  const addToCart = (shipToBeAdded: Starship, qty = 1) => {
    setItemsInCart(prev => {
      const found = prev.find(
        prevShip => prevShip.ship.url === shipToBeAdded.url,
      );
      if (found) {
        const newQty = Math.min(found.quantity + qty, MAX_PER_ITEM);
        return prev.map(prevShip =>
          prevShip.ship.url === shipToBeAdded.url
            ? { ...prevShip, quantity: newQty }
            : prevShip,
        );
      }
      return [
        ...prev,
        { ship: shipToBeAdded, quantity: Math.min(qty, MAX_PER_ITEM) },
      ];
    });
  };

  const removeFromCart = (url: string) =>
    setItemsInCart(prev => prev.filter(prevShip => prevShip.ship.url !== url));
  const setQuantity = (url: string, qty: number) =>
    setItemsInCart(prev =>
      prev.map(prevShip =>
        prevShip.ship.url === url
          ? { ...prevShip, quantity: Math.max(0, Math.min(qty, MAX_PER_ITEM)) }
          : prevShip,
      ),
    );
  const clearCart = () => setItemsInCart([]);

  const totalQuantity = itemsInCart.reduce(
    (totalQtySum, currentShip) => totalQtySum + currentShip.quantity,
    0,
  );
  const subtotalAED = itemsInCart.reduce(
    (subTotal, currentShip) =>
      subTotal +
      creditsToAED(currentShip.ship.cost_in_credits) * currentShip.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        itemsInCart,
        addToCart,
        removeFromCart,
        setQuantity,
        clearCart,
        totalQuantity,
        subtotalAED,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const cartContext = useContext(CartContext);
  if (!cartContext) throw new Error('CartProvider Not Found');
  return cartContext;
};
