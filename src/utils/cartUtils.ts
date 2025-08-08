import { Product } from '../types';

export interface CartItem {
  productId: string;
  variantId?: string;
  quantity: number;
  product: Product;
}

export const addToCart = (
  product: Product,
  variantId?: string,
  quantity: number = 1,
  currentCart: CartItem[] = []
): CartItem[] => {
  const existingItemIndex = currentCart.findIndex(
    item => item.productId === product.id && item.variantId === variantId
  );

  if (existingItemIndex >= 0) {
    // Update existing item quantity
    const updatedCart = [...currentCart];
    updatedCart[existingItemIndex] = {
      ...updatedCart[existingItemIndex],
      quantity: updatedCart[existingItemIndex].quantity + quantity
    };
    return updatedCart;
  } else {
    // Add new item
    return [
      ...currentCart,
      {
        productId: product.id,
        variantId,
        quantity,
        product
      }
    ];
  }
};

export const removeFromCart = (
  productId: string,
  variantId: string | undefined,
  currentCart: CartItem[]
): CartItem[] => {
  return currentCart.filter(
    item => !(item.productId === productId && item.variantId === variantId)
  );
};

export const updateQuantity = (
  productId: string,
  variantId: string | undefined,
  quantity: number,
  currentCart: CartItem[]
): CartItem[] => {
  if (quantity <= 0) {
    return removeFromCart(productId, variantId, currentCart);
  }

  return currentCart.map(item =>
    item.productId === productId && item.variantId === variantId
      ? { ...item, quantity }
      : item
  );
};

export const getCartTotal = (cart: CartItem[]): number => {
  return cart.reduce((total, item) => {
    return total + (item.product.price * item.quantity);
  }, 0);
};

export const getCartItemCount = (cart: CartItem[]): number => {
  return cart.reduce((count, item) => count + item.quantity, 0);
}; 