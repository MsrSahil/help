import React from 'react';

const UrbanPage = () => {
  // Mock data for professionals
  const professionals = [
    {
      id: 1,
      name: 'Eleanor Vance',
      role: 'Lead Architect',
      specialty: 'Specializes in sustainable and eco-friendly building designs.',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Eleanor',
    },
    {
      id: 2,
      name: 'Marcus Holloway',
      role: 'Interior Designer',
      specialty: 'Expert in minimalist and modern interior aesthetics for urban living.',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Marcus',
    },
    {
      id: 3,
      name: 'Isabella Rossi',
      role: 'Structural Engineer',
      specialty: 'Focuses on complex structural systems for high-rise buildings.',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Isabella',
    },
    {
      id: 4,
      name: 'Javier Morales',
      role: 'Landscape Architect',
      specialty: 'Designs breathtaking outdoor spaces and green roofs.',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Javier',
    },
     {
      id: 5,
      name: 'Samantha Chen',
      role: 'Project Manager',
      specialty: 'Ensures projects are delivered on time and within budget.',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Samantha',
    },
    {
      id: 6,
      name: 'Leo Maxwell',
      role: 'Urban Planner',
      specialty: 'Shapes the future of cityscapes with strategic planning.',
      image: 'https://placehold.co/400x400/111827/7f8ea3?text=Leo',
    },
  ];

  return (
    <div className="bg-gray-900 text-gray-300 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white">Hire Top Professionals</h1>
          <p className="text-lg text-gray-400 mt-2">Connect with the best architects and designers to build your dream space.</p>
        </div>

        {/* Professionals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {professionals.map(pro => (
            // Professional Card
            <div key={pro.id} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col justify-between transform hover:scale-105 transition-transform duration-300">
              <div>
                <img src={pro.image} alt={pro.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-white">{pro.name}</h2>
                  <p className="text-indigo-400 font-semibold mt-1">{pro.role}</p>
                  <p className="text-gray-400 mt-3 h-20">{pro.specialty}</p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <button className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition-colors">
                  Contact {pro.name.split(' ')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UrbanPage;
