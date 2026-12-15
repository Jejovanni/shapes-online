export interface Product {
  id: string;
  name: string;
  price: number; // Keep as number for math
  originalPrice?: number;
  image: string;
  category?: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}