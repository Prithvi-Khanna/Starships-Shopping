export interface Starship {
  name: string;
  model: string;
  manufacturer: string;
  cost_in_credits: string;
  crew: string;
  passengers: string;
  url: string;
}

export interface CartItem {
  ship: Starship;
  quantity: number;
}

export interface CartContextType {
  itemsInCart: CartItem[];
  addToCart: (ship: Starship, qty?: number) => void;
  removeFromCart: (url: string) => void;
  setQuantity: (url: string, qty: number) => void;
  clearCart: () => void;
  totalQuantity: number;
  subtotalAED: number;
}

export type StarshipSearchCache = Record<string, Starship[]>;

export const BASE = 'https://swapi.dev/api';

export const STORAGE_KEY = 'STARSHIPS_CART_V1';
export const MAX_PER_ITEM = 5;

export const TAX = 0.05;

export const CARD_HEIGHT = 120;
export const CARD_MARGIN = 8;
