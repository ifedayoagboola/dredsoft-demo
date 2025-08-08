export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  inStock?: boolean;
  price?: number;
}

export interface ProductBadge {
  id: string;
  text: string;
  type: 'sale' | 'new' | 'featured' | 'limited' | 'custom';
  color?: string;
}

export interface ProductRating {
  average: number;
  count: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  currency?: string;
  image: string;
  variants?: ProductVariant[];
  inStock: boolean;
  rating?: ProductRating;
  badges?: ProductBadge[];
  quantity?: number;
}

export interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  currency?: string;
  image: string;
  variants?: ProductVariant[];
  inStock: boolean;
  rating?: ProductRating;
  badges?: ProductBadge[];
  quantity?: number;
  onAddToCart?: (productId: string, variantId?: string, quantity?: number) => Promise<void>;
  onQuantityChange?: (productId: string, quantity: number) => void;
} 