# Product Card Component

A responsive Product Card component built with React, TypeScript, and Tailwind CSS for product listing pages.

## Features

- ✅ **Responsive Design**: Adapts from 1 column on mobile to 4 columns on large screens
- ✅ **Product Image**: High-quality images with hover effects and "Out of Stock" overlay
- ✅ **Product Information**: Name and price with proper typography
- ✅ **Rating System**: Star ratings with review counts
- ✅ **Product Badges**: Sale, new, featured, limited badges with color coding
- ✅ **Variant Selection**: Dropdown for product variants with individual stock status
- ✅ **Quantity Stepper**: Interactive quantity selector with +/- buttons
- ✅ **Add to Cart**: Functional button with proper states and quantity support
- ✅ **Out of Stock Handling**: Button disabled and replaced with "Out of Stock" text
- ✅ **Skeleton Loading**: Shimmering placeholders during data loading
- ✅ **Dynamic Pricing**: Price updates based on selected variant with currency support
- ✅ **Optimistic UI**: Loading states and toast notifications for cart operations
- ✅ **Error Handling**: Graceful error handling with user feedback

- ✅ **Locale Price Formatting**: Proper currency formatting based on locale
- ✅ **Reduced Motion Support**: Respects user's motion preferences
- ✅ **Modern UI/UX**: Clean design with hover effects, transitions, and accessibility features

## Project Structure

```
src/
├── components/
│   ├── ProductCard.tsx          # Main product card component
│   ├── ProductCard.Skeleton.tsx # Skeleton loading component
│   ├── ProductListing.tsx       # Product listing with loading states
│   ├── ProductRating.tsx        # Star rating component
│   ├── QuantityStepper.tsx      # Quantity selector component
│   └── Toast.tsx                # Toast notification component
├── data/
│   └── sampleProducts.ts        # Sample product data
├── types/
│   └── index.ts                 # TypeScript interfaces
├── utils/
│   ├── cartUtils.ts             # Cart utility functions
│   └── formatters.ts            # Price and formatting utilities
├── App.tsx                      # Main application component
└── index.css                    # Tailwind CSS imports
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Create React App** - Build tool and development environment

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dredsoft-labs
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Component Usage

```tsx
import ProductCard from './components/ProductCard';

const product = {
  id: '1',
  name: 'Premium Wireless Headphones',
  price: 199.99,
  currency: 'USD',
  image: 'https://example.com/image.jpg',
  variants: [
    { id: '1-1', name: 'Color', value: 'Black', price: 199.99 },
    { id: '1-2', name: 'Color', value: 'White', price: 219.99 }
  ],
  inStock: true
};

const handleAddToCart = async (productId: string, variantId?: string, quantity?: number): Promise<void> => {
  // Your cart logic here
  console.log(`Added to cart: Product ${productId}${variantId ? ` with variant ${variantId}` : ''} quantity: ${quantity || 1}`);
};

<ProductCard
  {...product}
  onAddToCart={handleAddToCart}
/>
```

## Features in Detail

### Responsive Grid Layout
- Mobile: 1 column
- Small screens: 2 columns
- Large screens: 3 columns
- Extra large: 4 columns

### Product Card Features
- **Image**: Square aspect ratio with hover zoom effect
- **Out of Stock Overlay**: Semi-transparent overlay with text
- **Product Name**: Truncated to 2 lines with ellipsis
- **Price**: Formatted with 2 decimal places
- **Variant Dropdown**: Only shows if variants exist
- **Add to Cart Button**: Disabled when out of stock or variant not selected

### Accessibility
- **Keyboard Navigation**: All interactive elements are tabbable with visible focus rings
- **ARIA Support**: Proper labels, descriptions, and live regions for screen readers
- **Semantic HTML**: Uses semantic elements like `<article>`, `<label>`, and proper heading structure
- **Color Contrast**: Minimum 4.5:1 contrast ratio for all text elements
- **Reduced Motion**: Respects `prefers-reduced-motion` media query
- **High Contrast**: Supports `prefers-contrast: high` mode
- **Screen Reader Support**: Comprehensive ARIA attributes and descriptions
- **Keyboard Operations**: Variant select and quantity stepper fully operable with keyboard



## Customization

### Styling
The component uses Tailwind CSS classes directly. You can customize by:

1. **Modifying Tailwind classes** directly in components
2. **Creating custom CSS** using Tailwind's `@apply` directive
3. **Extending Tailwind configuration** in `tailwind.config.js`
4. **Adding custom utility classes** in `src/index.css`

### Data Structure
The component expects a specific data structure defined in `src/types/index.ts`. You can extend the interfaces to add more fields as needed.

### Cart Integration
The component provides an `onAddToCart` callback that you can integrate with your cart management system. Utility functions are provided in `src/utils/cartUtils.ts`.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
