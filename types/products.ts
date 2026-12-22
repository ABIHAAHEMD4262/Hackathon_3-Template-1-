// src/types/products.ts
export interface Product {
  _id: string;
  name: string;
  _type: "products";
  image?: {
    assets: {
      _ref: string;
      _type: "image";
    };
  };
  price: number;
  description?: string;
  category: string;
  discountPercent: number;
  new: boolean;
  colors: string[]; // Updated to hold an array of strings
  sizes: string[];  // Updated to hold an array of strings
  slug: {
    _type: "slug";
    current: string;
  };
  inventory: number;
  selectedSize?: string; // The size the shopper chose (cart only)
}

// Define the CartItem type
export interface CartItem {
  _id: string;
  name: string;
  image?: {
    assets: {
      _ref: string;
      _type: "image";
    };
  };
  price: number;
  inventory: number; // Quantity in the cart
  selectedSize?: string; // The size the shopper chose
}