import React from 'react';

const BlinkitPage = () => {
  // Mock data for suppliers
  const suppliers = [
    { id: 1, name: 'Apex Hardware Supplies', image: 'https://placehold.co/400x250/111827/7f8ea3?text=Apex+Hardware' },
    { id: 2, name: 'Keystone Construction Materials', image: 'https://placehold.co/400x250/111827/7f8ea3?text=Keystone' },
    { id: 3, name: 'Pinnacle Steel & Concrete', image: 'https://placehold.co/400x250/111827/7f8ea3?text=Pinnacle' },
  ];

  // Mock data for material categories
  const categories = [
    { id: 1, name: 'Bricks & Blocks', image: 'https://placehold.co/400x400/111827/7f8ea3?text=Bricks' },
    { id: 2, name: 'Cement & Concrete', image: 'https://placehold.co/400x400/111827/7f8ea3?text=Cement' },
    { id: 3, name: 'Steel & Metals', image: 'https://placehold.co/400x400/111827/7f8ea3?text=Steel' },
    { id: 4, name: 'Sand & Aggregates', image: 'https://placehold.co/400x400/111827/7f8ea3?text=Sand' },
    { id: 5, name: 'Pipes & Fittings', image: 'https://placehold.co/400x400/111827/7f8ea3?text=Pipes' },
    { id: 6, name: 'Electrical Supplies', image: 'https://placehold.co/400x400/111827/7f8ea3?text=Electrical' },
    { id: 7, name: 'Paints & Finishes', image: 'https://placehold.co/400x400/111827/7f8ea3?text=Paint' },
    { id: 8, name: 'Tools & Equipment', image: 'https://placehold.co/400x400/111827/7f8ea3?text=Tools' },
  ];

  return (
    <div className="bg-gray-900 text-gray-300 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header and Search Bar */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">Building Materials, Delivered Fast</h1>
          <p className="text-lg text-gray-400 mt-2">Source everything for your construction needs from trusted suppliers.</p>
          <div className="mt-8 max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search for bricks, cement, steel..."
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-full py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>
        
        {/* Featured Suppliers */}
        <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Shop by Supplier</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {suppliers.map(supplier => (
                    <div key={supplier.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-300">
                        <img src={supplier.image} alt={supplier.name} className="w-full h-40 object-cover" />
                        <div className="p-4">
                            <h3 className="text-lg font-semibold text-white">{supplier.name}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>


        {/* Category Grid */}
        <h2 className="text-2xl font-bold text-white mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map(category => (
            <div
              key={category.id}
              className="bg-gray-800 rounded-lg shadow-lg overflow-hidden text-center p-4 cursor-pointer transform hover:scale-105 transition-transform duration-300"
            >
              <img src={category.image} alt={category.name} className="w-full h-32 object-cover rounded-md mx-auto" />
              <h3 className="text-md font-semibold text-white mt-4 h-12 flex items-center justify-center">{category.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlinkitPage;

