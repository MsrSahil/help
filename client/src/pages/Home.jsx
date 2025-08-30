import React from 'react';

const HomePage = () => {
  return (
    <div className="bg-gray-900 text-gray-300 min-h-screen">
      
      {/* Hero Section */}
      <main>
        <div className="relative">
          <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <div className="relative py-24 px-4 sm:px-6 lg:px-8">
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Innovative Architectural Solutions
              </h1>
              <p className="mt-6 max-w-3xl text-xl text-gray-400">
                We craft beautiful, functional, and sustainable spaces that inspire. From concept to completion, our team is dedicated to bringing your vision to life.
              </p>
              <div className="mt-8">
                <a
                  href="#"
                  className="inline-block bg-indigo-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-indigo-700 transition-transform transform hover:-translate-y-1"
                >
                  Explore Our Work
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <section className="py-20 bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-white">Our Services</h2>
              <p className="mt-4 text-lg text-gray-400">
                Comprehensive services for every stage of your project.
              </p>
            </div>
            <div className="mt-12 grid gap-10 sm:grid-cols-1 md:grid-cols-3">
              {/* Service Card 1 */}
              <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-gray-700 text-indigo-400">
                  {/* Inline SVG Icon */}
                  <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">Architectural Design</h3>
                <p className="mt-2 text-base text-gray-400">
                  Creating blueprints for residential, commercial, and public spaces that blend aesthetics with functionality.
                </p>
              </div>
              {/* Service Card 2 */}
              <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
                 <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-gray-700 text-indigo-400">
                  <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                  </svg>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">Interior Planning</h3>
                <p className="mt-2 text-base text-gray-400">
                  Designing interior spaces that are not only beautiful but also practical and comfortable for everyday use.
                </p>
              </div>
              {/* Service Card 3 */}
              <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-gray-700 text-indigo-400">
                   <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">Project Management</h3>
                <p className="mt-2 text-base text-gray-400">
                  Overseeing your project from start to finish, ensuring it's on time, within budget, and to the highest quality.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-base text-gray-400">&copy; 2024 Architect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;

