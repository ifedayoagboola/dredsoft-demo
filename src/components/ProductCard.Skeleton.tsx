import React from 'react';

const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
      {/* Image Skeleton */}
      <div className="relative aspect-square bg-gray-200">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse"></div>
      </div>

      {/* Content Skeleton */}
      <div className="p-3 sm:p-4 lg:p-5 space-y-2 sm:space-y-3 lg:space-y-4">
        {/* Title Skeleton */}
        <div className="space-y-2">
          <div className="h-4 sm:h-5 lg:h-6 bg-gray-200 rounded w-3/4"></div>
          <div className="h-4 sm:h-5 lg:h-6 bg-gray-200 rounded w-1/2"></div>
        </div>

        {/* Price Skeleton */}
        <div className="h-5 sm:h-6 lg:h-7 bg-gray-200 rounded w-1/3"></div>

        {/* Rating Skeleton */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          <div className="flex space-x-0.5 sm:space-x-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-3 h-3 sm:w-4 sm:h-4 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="h-3 sm:h-4 bg-gray-200 rounded w-8 sm:w-10"></div>
        </div>

        {/* Variant Selector Skeleton */}
        <div className="space-y-2">
          <div className="h-3 sm:h-4 bg-gray-200 rounded w-12 sm:w-16"></div>
          <div className="h-8 sm:h-10 lg:h-12 bg-gray-200 rounded"></div>
        </div>

        {/* Quantity Stepper Skeleton */}
        <div className="space-y-2">
          <div className="h-3 sm:h-4 bg-gray-200 rounded w-14 sm:w-20"></div>
          <div className="flex items-center space-x-1 sm:space-x-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 bg-gray-200 rounded"></div>
            <div className="w-10 h-7 sm:w-12 sm:h-8 lg:w-14 lg:h-9 bg-gray-200 rounded"></div>
            <div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 bg-gray-200 rounded"></div>
          </div>
        </div>

        {/* Button Skeleton */}
        <div className="h-10 sm:h-12 lg:h-14 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton; 