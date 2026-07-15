export interface Starship {
  title: string;
  category: string;
  brand: string;
  price: number;
  crew: string;
  passengers: string;
  url: string;
  description: string;
  id: number;
  stock?: number;
  // reviews: number;
  images: string[];
}

export interface CartItem {
  ship: Starship;
  quantity: number;
}

export interface CartContextType {
  itemsInCart: CartItem[];
  addToCart: (ship: Starship, qty?: number) => void;
    removeFromCart: (id: number) => void;
    setQuantity: (id: number, qty: number) => void;
  clearCart: () => void;
  totalQuantity: number;
  subtotalAED: number;
}

export type StarshipSearchCache = Record<string, Starship[]>;

export const BASE = 'https://dummyjson.com/';

export const STORAGE_KEY = 'STARSHIPS_CART_V1';
export const MAX_PER_ITEM = 5;

export const TAX = 0.05;

export const CARD_HEIGHT = 120;
export const CARD_MARGIN = 8;
