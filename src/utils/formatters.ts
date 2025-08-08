export const formatPrice = (price: number, currency: string = 'USD', locale: string = 'en-US'): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(price);
};

export const formatRating = (rating: number): string => {
  return rating.toFixed(1);
};

export const getBadgeColor = (type: string): string => {
  switch (type) {
    case 'sale':
      return 'bg-red-500 text-white';
    case 'new':
      return 'bg-green-500 text-white';
    case 'featured':
      return 'bg-blue-500 text-white';
    case 'limited':
      return 'bg-purple-500 text-white';
    default:
      return 'bg-gray-500 text-white';
  }
}; 