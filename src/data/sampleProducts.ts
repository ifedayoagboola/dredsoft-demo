import { Product } from '../types';

export const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 199.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    variants: [
      { id: '1-1', name: 'Color', value: 'Black', inStock: true, price: 199.99 },
      { id: '1-2', name: 'Color', value: 'White', inStock: true, price: 219.99 },
      { id: '1-3', name: 'Color', value: 'Blue', inStock: false, price: 199.99 }
    ],
    inStock: true,
    rating: { average: 4.5, count: 128 },
    badges: [
      { id: '1-badge-1', text: 'Best Seller', type: 'featured' },
      { id: '1-badge-2', text: '20% Off', type: 'sale' }
    ],
    quantity: 1
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    price: 299.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    variants: [
      { id: '2-1', name: 'Size', value: 'Small', inStock: true, price: 299.99 },
      { id: '2-2', name: 'Size', value: 'Medium', inStock: true, price: 329.99 },
      { id: '2-3', name: 'Size', value: 'Large', inStock: false, price: 349.99 }
    ],
    inStock: true,
    rating: { average: 4.2, count: 89 },
    badges: [
      { id: '2-badge-1', text: 'New', type: 'new' }
    ],
    quantity: 1
  },
  {
    id: '3',
    name: 'Ultra HD Camera Lens',
    price: 599.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop',
    variants: [],
    inStock: false,
    rating: { average: 4.8, count: 45 },
    badges: [
      { id: '3-badge-1', text: 'Limited', type: 'limited' }
    ],
    quantity: 1
  },
  {
    id: '4',
    name: 'Ergonomic Office Chair',
    price: 399.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
    variants: [
      { id: '4-1', name: 'Material', value: 'Leather', inStock: true, price: 499.99 },
      { id: '4-2', name: 'Material', value: 'Fabric', inStock: true, price: 399.99 }
    ],
    inStock: true,
    rating: { average: 4.6, count: 203 },
    badges: [
      { id: '4-badge-1', text: 'Featured', type: 'featured' }
    ],
    quantity: 1
  },
  {
    id: '5',
    name: 'Wireless Bluetooth Speaker',
    price: 149.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    variants: [
      { id: '5-1', name: 'Color', value: 'Black', inStock: true, price: 149.99 },
      { id: '5-2', name: 'Color', value: 'White', inStock: true, price: 149.99 },
      { id: '5-3', name: 'Color', value: 'Red', inStock: true, price: 159.99 }
    ],
    inStock: true,
    rating: { average: 4.3, count: 156 },
    badges: [
      { id: '5-badge-1', text: 'Sale', type: 'sale' }
    ],
    quantity: 1
  },
  {
    id: '6',
    name: 'Gaming Mechanical Keyboard',
    price: 129.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop',
    variants: [
      { id: '6-1', name: 'Switch Type', value: 'Blue', inStock: true, price: 129.99 },
      { id: '6-2', name: 'Switch Type', value: 'Brown', inStock: true, price: 139.99 },
      { id: '6-3', name: 'Switch Type', value: 'Red', inStock: true, price: 129.99 }
    ],
    inStock: true,
    rating: { average: 4.7, count: 312 },
    badges: [
      { id: '6-badge-1', text: 'Popular', type: 'featured' }
    ],
    quantity: 1
  },
  {
    id: '7',
    name: 'Portable Power Bank',
    price: 79.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&h=400&fit=crop',
    variants: [
      { id: '7-1', name: 'Capacity', value: '10,000mAh', inStock: true, price: 79.99 },
      { id: '7-2', name: 'Capacity', value: '20,000mAh', inStock: true, price: 119.99 },
      { id: '7-3', name: 'Capacity', value: '30,000mAh', inStock: false, price: 159.99 }
    ],
    inStock: true,
    rating: { average: 4.4, count: 234 },
    badges: [
      { id: '7-badge-1', text: 'Fast Charging', type: 'featured' }
    ],
    quantity: 1
  },
  {
    id: '8',
    name: 'Smart Home Security Camera',
    price: 189.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    variants: [
      { id: '8-1', name: 'Resolution', value: '1080p', inStock: true, price: 189.99 },
      { id: '8-2', name: 'Resolution', value: '4K', inStock: true, price: 299.99 }
    ],
    inStock: true,
    rating: { average: 4.6, count: 167 },
    badges: [
      { id: '8-badge-1', text: 'Night Vision', type: 'featured' }
    ],
    quantity: 1
  },
  {
    id: '9',
    name: 'Wireless Earbuds Pro',
    price: 249.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
    variants: [
      { id: '9-1', name: 'Color', value: 'Black', inStock: true, price: 249.99 },
      { id: '9-2', name: 'Color', value: 'White', inStock: true, price: 249.99 },
      { id: '9-3', name: 'Color', value: 'Rose Gold', inStock: false, price: 269.99 }
    ],
    inStock: true,
    rating: { average: 4.8, count: 445 },
    badges: [
      { id: '9-badge-1', text: 'Noise Cancelling', type: 'featured' },
      { id: '9-badge-2', text: 'Best Seller', type: 'featured' }
    ],
    quantity: 1
  },
  {
    id: '10',
    name: 'Digital Drawing Tablet',
    price: 399.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=400&fit=crop',
    variants: [
      { id: '10-1', name: 'Size', value: 'Small', inStock: true, price: 299.99 },
      { id: '10-2', name: 'Size', value: 'Medium', inStock: true, price: 399.99 },
      { id: '10-3', name: 'Size', value: 'Large', inStock: true, price: 599.99 }
    ],
    inStock: true,
    rating: { average: 4.9, count: 89 },
    badges: [
      { id: '10-badge-1', text: 'Pressure Sensitive', type: 'featured' }
    ],
    quantity: 1
  },
  {
    id: '11',
    name: 'Smart Coffee Maker',
    price: 179.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
    variants: [
      { id: '11-1', name: 'Capacity', value: '8 Cups', inStock: true, price: 179.99 },
      { id: '11-2', name: 'Capacity', value: '12 Cups', inStock: true, price: 219.99 }
    ],
    inStock: true,
    rating: { average: 4.3, count: 156 },
    badges: [
      { id: '11-badge-1', text: 'WiFi Connected', type: 'featured' }
    ],
    quantity: 1
  },
  {
    id: '12',
    name: 'Fitness Resistance Bands Set',
    price: 34.99,
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
    variants: [
      { id: '12-1', name: 'Resistance', value: 'Light', inStock: true, price: 24.99 },
      { id: '12-2', name: 'Resistance', value: 'Medium', inStock: true, price: 34.99 },
      { id: '12-3', name: 'Resistance', value: 'Heavy', inStock: true, price: 44.99 }
    ],
    inStock: true,
    rating: { average: 4.5, count: 278 },
    badges: [
      { id: '12-badge-1', text: 'Home Workout', type: 'featured' },
      { id: '12-badge-2', text: 'Sale', type: 'sale' }
    ],
    quantity: 1
  }
]; 