import React from 'react';
import ProductListing from './components/ProductListing';

function App() {
    return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 text-center">
            Product Listing
          </h1>
          <p className="text-sm sm:text-base text-gray-600 text-center mt-2 sm:mt-3">
            Browse our collection of premium products
          </p>
        </header>

        <main>
          <ProductListing />
        </main>
      </div>
    </div>
  );
}

export default App;
