export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  price?: string;
  mercadoPagoLink?: string;
  images?: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
}
