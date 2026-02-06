export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  image: string;
  savePercent: number;
  tag?: string;
  rating?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  image: string;
  text: string;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}