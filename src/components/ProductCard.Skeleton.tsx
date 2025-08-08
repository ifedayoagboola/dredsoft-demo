import React from 'react';

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
      {/* Image Skeleton */}
      <div className="relative aspect-square bg-gray-200">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse"></div>
      </div>

      {/* Content Skeleton */}
      <div className="p-2 sm:p-3 space-y-1.5 sm:space-y-2">
        {/* Title Skeleton */}
        <div className="space-y-1.5">
          <div className="h-3 bg-gray-200 rounded w-3/4"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>

        {/* Price Skeleton */}
        <div className="h-4 sm:h-5 bg-gray-200 rounded w-1/3"></div>

        {/* Rating Skeleton */}
        <div className="flex items-center space-x-1">
          <div className="flex space-x-0.5">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-2.5 h-2.5 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="h-3 bg-gray-200 rounded w-8"></div>
        </div>

        {/* Variant Selector Skeleton */}
        <div className="space-y-1.5">
          <div className="h-2 bg-gray-200 rounded w-12"></div>
          <div className="h-6 sm:h-8 bg-gray-200 rounded"></div>
        </div>

        {/* Quantity Stepper Skeleton */}
        <div className="space-y-1.5">
          <div className="h-2 bg-gray-200 rounded w-14"></div>
          <div className="flex items-center space-x-1">
            <div className="w-6 h-6 bg-gray-200 rounded"></div>
            <div className="w-8 h-6 bg-gray-200 rounded"></div>
            <div className="w-6 h-6 bg-gray-200 rounded"></div>
          </div>
        </div>

        {/* Button Skeleton */}
        <div className="h-8 sm:h-10 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton; 