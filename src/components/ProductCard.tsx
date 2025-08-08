import React, { useState } from 'react';
import { ProductCardProps } from '../types';
import { formatPrice, getBadgeColor } from '../utils/formatters';
import ProductRating from './ProductRating';
import QuantityStepper from './QuantityStepper';
import Toast from './Toast';

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  currency = 'USD',
  image,
  variants = [],
  inStock,
  rating,
  badges = [],
  quantity = 1,
  onAddToCart,
  onQuantityChange
}) => {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [localQuantity, setLocalQuantity] = useState(quantity);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error'; isVisible: boolean }>({
    message: '',
    type: 'success',
    isVisible: false
  });

  const handleAddToCart = async () => {
    if (!onAddToCart) return;
    
    setIsLoading(true);
    try {
      await onAddToCart(id, selectedVariant || undefined, localQuantity);
      setToast({
        message: 'Added to cart',
        type: 'success',
        isVisible: true
      });
    } catch (error) {
      setToast({
        message: "Couldn't add to cart. Try again.",
        type: 'error',
        isVisible: true
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    setLocalQuantity(newQuantity);
    if (onQuantityChange) {
      onQuantityChange(id, newQuantity);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!isButtonDisabled) {
        handleAddToCart();
      }
    }
  };

  // Check if selected variant is in stock and get its price
  const selectedVariantData = variants.find(v => v.id === selectedVariant);
  const isSelectedVariantInStock = selectedVariantData ? selectedVariantData.inStock !== false : true;
  
  // Calculate displayed price based on selected variant
  const displayedPrice = selectedVariantData?.price || price;
  
  const isButtonDisabled = !inStock || (variants.length > 0 && !selectedVariant) || !isSelectedVariantInStock || isLoading;

  return (
    <article className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        {badges.length > 0 && (
          <div className="absolute top-1 left-1 flex flex-wrap gap-0.5" role="group" aria-label="Product badges">
            {badges.map((badge) => (
              <span
                key={badge.id}
                className={`px-1 py-0.5 text-xs font-medium rounded ${getBadgeColor(badge.type)}`}
                aria-label={`${badge.text} badge`}
              >
                {badge.text}
              </span>
            ))}
          </div>
        )}

        {/* Out of Stock Overlay */}
        {!inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center" aria-hidden="true">
            <span className="text-white font-semibold text-sm sm:text-base">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-3 sm:p-4 lg:p-5 space-y-2 sm:space-y-3 lg:space-y-4">
        {/* Product Name */}
        <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-800 line-clamp-2" id={`product-name-${id}`}>
          {name}
        </h3>

        {/* Rating */}
        {rating && (
          <ProductRating average={rating.average} count={rating.count} />
        )}

        {/* Product Price */}
        <div 
          className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900"
          aria-live="polite"
          aria-label={`Price: ${formatPrice(displayedPrice, currency)}`}
        >
          {formatPrice(displayedPrice, currency)}
        </div>

        {/* Variant Options */}
        {variants.length > 0 && (
          <div>
            <label 
              htmlFor={`variant-select-${id}`}
              className="block text-sm sm:text-base font-medium text-gray-700 mb-1 sm:mb-2"
              id={`variant-label-${id}`}
            >
              {variants[0]?.name || 'Options'}
            </label>
            <select
              id={`variant-select-${id}`}
              value={selectedVariant}
              onChange={(e) => setSelectedVariant(e.target.value)}
              className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
              disabled={!inStock}
              aria-labelledby={`variant-label-${id}`}
              aria-describedby={selectedVariant ? `variant-description-${id}` : undefined}
            >
              <option value="">Select an option</option>
              {variants.map((variant) => (
                <option 
                  key={variant.id} 
                  value={variant.id}
                  disabled={variant.inStock === false}
                >
                  {variant.value} {variant.inStock === false ? '(Out of Stock)' : ''}
                </option>
              ))}
            </select>
            {selectedVariant && (
              <div id={`variant-description-${id}`} className="sr-only">
                Selected variant: {variants.find(v => v.id === selectedVariant)?.value}
              </div>
            )}
          </div>
        )}

        {/* Quantity Stepper */}
        <div>
          <label 
            htmlFor={`quantity-input-${id}`}
            className="block text-sm sm:text-base font-medium text-gray-700 mb-1 sm:mb-2"
            id={`quantity-label-${id}`}
          >
            Quantity
          </label>
          <QuantityStepper
            quantity={localQuantity}
            onQuantityChange={handleQuantityChange}
            disabled={!inStock}
            productId={id}
            ariaLabelledBy={`quantity-label-${id}`}
          />
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          onKeyDown={handleKeyDown}
          disabled={isButtonDisabled}
          className={`w-full py-2 sm:py-3 lg:py-4 px-3 sm:px-4 rounded-md text-sm sm:text-base font-medium transition-colors duration-200 ${
            !isButtonDisabled
              ? 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          aria-describedby={isButtonDisabled ? `button-description-${id}` : undefined}
          tabIndex={0}
        >
          {isLoading ? (
            <div className="flex items-center justify-center space-x-1 sm:space-x-2">
              <svg className="animate-spin h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Adding...</span>
            </div>
          ) : inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
        {isButtonDisabled && (
          <div id={`button-description-${id}`} className="sr-only">
            Button is disabled because {!inStock ? 'product is out of stock' : 'variant selection is required'}
          </div>
        )}
      </div>
      
      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
      />
    </article>
  );
};

export default ProductCard; 