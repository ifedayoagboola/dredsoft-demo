import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import ProductCardSkeleton from './ProductCard.Skeleton';
import { sampleProducts } from '../data/sampleProducts';

const ProductListing: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setProducts(sampleProducts);
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = async (productId: string, variantId?: string, quantity?: number): Promise<void> => {
    // Simulate API call with random success/failure
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const success = Math.random() > 0.1; // 90% success rate
        if (success) {
          console.log(`Added to cart: Product ${productId}${variantId ? ` with variant ${variantId}` : ''} quantity: ${quantity || 1}`);
          resolve();
        } else {
          reject(new Error('Failed to add to cart'));
        }
      }, 1000); // Simulate 1 second delay
    });
  };

  const handleQuantityChange = (productId: string, quantity: number) => {
    console.log(`Quantity changed for product ${productId}: ${quantity}`);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6 gap-3 sm:gap-4">
        {[...Array(8)].map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6 gap-3 sm:gap-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          {...product}
          onAddToCart={handleAddToCart}
          onQuantityChange={handleQuantityChange}
        />
      ))}
    </div>
  );
};

export default ProductListing; 