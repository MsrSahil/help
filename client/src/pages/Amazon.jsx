import React from 'react';

const AmazonPage = () => {
  // Mock data for product cards
  const products = [
    {
      id: 1,
      name: 'High-Performance Wireless Mouse',
      price: '59.99',
      rating: 4.8,
      reviews: '1,280',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Mouse',
    },
    {
      id: 2,
      name: 'Mechanical Gaming Keyboard',
      price: '129.99',
      rating: 4.9,
      reviews: '2,450',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Keyboard',
    },
    {
      id: 3,
      name: '4K Ultra HD Monitor',
      price: '349.50',
      rating: 4.7,
      reviews: '890',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Monitor',
    },
    {
      id: 4,
      name: 'Noise-Cancelling Headphones',
      price: '199.00',
      rating: 4.8,
      reviews: '5,600',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Headphones',
    },
     {
      id: 5,
      name: 'Professional Studio Microphone',
      price: '89.99',
      rating: 4.6,
      reviews: '980',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Mic',
    },
    {
      id: 6,
      name: 'Ergonomic Office Chair',
      price: '250.00',
      rating: 4.5,
      reviews: '1,120',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Chair',
    },
    {
      id: 7,
      name: 'Smart LED Desk Lamp',
      price: '45.50',
      rating: 4.7,
      reviews: '3,210',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Lamp',
    },
    {
      id: 8,
      name: 'Portable SSD 1TB',
      price: '110.00',
      rating: 4.9,
      reviews: '4,500',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=SSD',
    },
  ];
  
  // Star rating component
  const StarRating = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <svg key={`full-${i}`} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
        ))}
        {halfStar && <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8-2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>}
        {[...Array(emptyStars)].map((_, i) => (
          <svg key={`empty-${i}`} className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
        ))}
      </div>
    );
  };


  return (
    <div className="bg-gray-900 text-gray-300 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-8">Featured Products</h1>
        
        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            // Product Card
            <div key={product.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col justify-between transform hover:scale-105 transition-transform duration-300">
              <div>
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-white h-14">{product.name}</h2>
                  <div className="flex items-center mt-2">
                    <StarRating rating={product.rating} />
                    <span className="text-gray-400 ml-2 text-sm">({product.reviews})</span>
                  </div>
                  <p className="text-2xl font-bold text-white mt-4">${product.price}</p>
                </div>
              </div>
              <div className="p-4 pt-0">
                <button className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AmazonPage;
