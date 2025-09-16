import React from 'react';

// Product component
const Product = () => {
  return (
    <div className="w-full scroll-smooth md:scroll-auto overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-evenly items-center gap-4 p-4 bg-gray-100 font-sans antialiased">

      {/* Left Card: Caldillo de perro */}
      <div
        className="relative w-72 h-72 rounded-xl shadow-lg bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: "url('assets/images/products/abula.png')" }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black opacity-10 rounded-lg"></div>
        <div className="absolute inset-0 flex items-end p-4">
          <div className="flex flex-col">
            <div className="bg-[linear-gradient(70.28194355134258deg,rgba(2,98,98,1.00)_0.0%,rgba(4,200,200,1.00)_100.0%)] rounded-md shadow-[0.0px_4.0px_4.0px_0.0px_rgba(0,0,0,0.25)] text-white text-lg font-semibold px-4 py-1 mb-2">
              280.00
            </div>
            <div className="bg-white text-gray-800 text-lg font-medium px-4 py-2 mb-2 rounded-md">
              Abula
            </div>
          </div>
        </div>
      </div>

      {/* Left Card: Caldillo de perro */}
      <div
        className="relative w-72 h-72 rounded-xl shadow-lg bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: "url('assets/images/products/aguadito.png')" }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black opacity-10 rounded-lg"></div>
        <div className="absolute inset-0 flex items-end p-4">
          <div className="flex flex-col">
            <div className="bg-[linear-gradient(70.28194355134258deg,rgba(2,98,98,1.00)_0.0%,rgba(4,200,200,1.00)_100.0%)] rounded-md shadow-[0.0px_4.0px_4.0px_0.0px_rgba(0,0,0,0.25)] text-white text-lg font-semibold px-4 py-1 mb-2">
              180.00
            </div>
            <div className="bg-white text-gray-800 text-lg font-medium px-4 py-2 mb-2 rounded-md">
              Aguadito
            </div>
          </div>
        </div>
      </div>


       {/* Left Card: Caldillo de perro */}
      <div
        className="relative w-72 h-72 rounded-xl shadow-lg bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: "url('assets/images/products/bob-chorbo.png')" }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black opacity-10 rounded-lg"></div>
        <div className="absolute inset-0 flex items-end p-4">
          <div className="flex flex-col">
            <div className="bg-[linear-gradient(70.28194355134258deg,rgba(2,98,98,1.00)_0.0%,rgba(4,200,200,1.00)_100.0%)] rounded-md shadow-[0.0px_4.0px_4.0px_0.0px_rgba(0,0,0,0.25)] text-white text-lg font-semibold px-4 py-1 mb-2">
              230.00
            </div>
            <div className="bg-white text-gray-800 text-lg font-medium px-4 py-2 mb-2 rounded-md">
              Bob Chorbo
            </div>
          </div>
        </div>
      </div>

     
       {/* Left Card: Caldillo de perro */}
      <div
        className="relative w-72 h-72 rounded-xl shadow-lg bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: "url('assets/images/products/caldillo.png')" }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black opacity-10 rounded-lg"></div>
        <div className="absolute inset-0 flex items-end p-4">
          <div className="flex flex-col">
            <div className="bg-[linear-gradient(70.28194355134258deg,rgba(2,98,98,1.00)_0.0%,rgba(4,200,200,1.00)_100.0%)] rounded-md shadow-[0.0px_4.0px_4.0px_0.0px_rgba(0,0,0,0.25)] text-white text-lg font-semibold px-4 py-1 mb-2">
              120.00
            </div>
            <div className="bg-white text-gray-800 text-lg font-medium px-4 py-2 mb-2 rounded-md">
              Caldillo de pero
            </div>
          </div>
        </div>
      </div>

      {/* Middle Card: Overlay */}
      <div
        className="relative w-72 h-72 rounded-xl shadow-lg overflow-hidden bg-cover bg-center bg-no-repeat"
      >
        {/* Overlay for better text readability and green tint */}
        <div className="absolute inset-0 bg-emerald-700 opacity-90 rounded-lg"> </div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 text-white">
          <h3 className="text-2xl font-bold mb-1">Cockchafer Soup</h3>
          <p className="text-xl mb-6">190.00</p>
          <button className="flex items-center bg-white text-emerald-700 px-6 py-3 rounded-md shadow-md hover:bg-gray-100 transition-colors">
            <span className="font-semibold text-lg mr-2">ADD</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
          </button>
        </div>
      </div>

     
       {/* Left Card: Caldillo de perro */}
      <div
        className="relative w-72 h-72 rounded-xl shadow-lg bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: "url('assets/images/products/fabada.png')" }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black opacity-10 rounded-lg"></div>
        <div className="absolute inset-0 flex items-end p-4">
          <div className="flex flex-col">
            <div className="bg-[linear-gradient(70.28194355134258deg,rgba(2,98,98,1.00)_0.0%,rgba(4,200,200,1.00)_100.0%)] rounded-md shadow-[0.0px_4.0px_4.0px_0.0px_rgba(0,0,0,0.25)] text-white text-lg font-semibold px-4 py-1 mb-2">
              90.00
            </div>
            <div className="bg-white text-gray-800 text-lg font-medium px-4 py-2 mb-2 rounded-md">
              Fabada Asturiana
            </div>
          </div>
        </div>
      </div>

     
       {/* Left Card: Caldillo de perro */}
      <div
        className="relative w-72 h-72 rounded-xl shadow-lg bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: "url('assets/images/products/goat-meat-pepper.png')" }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black opacity-10 rounded-lg"></div>
        <div className="absolute inset-0 flex items-end p-4">
          <div className="flex flex-col">
            <div className="bg-[linear-gradient(70.28194355134258deg,rgba(2,98,98,1.00)_0.0%,rgba(4,200,200,1.00)_100.0%)] rounded-md shadow-[0.0px_4.0px_4.0px_0.0px_rgba(0,0,0,0.25)] text-white text-lg font-semibold px-4 py-1 mb-2">
              320.00
            </div>
            <div className="bg-white text-gray-800 text-lg font-medium px-4 py-2 mb-2 rounded-md">
              Goat Meat Pepper
            </div>
          </div>
        </div>
      </div>

      
       {/* Left Card: Caldillo de perro */}
      <div
        className="relative w-72 h-72 rounded-xl shadow-lg bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: "url('assets/images/products/ground-nut-soap.png')" }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black opacity-10 rounded-lg"></div>
        <div className="absolute inset-0 flex items-end p-4">
          <div className="flex flex-col">
            <div className="bg-[linear-gradient(70.28194355134258deg,rgba(2,98,98,1.00)_0.0%,rgba(4,200,200,1.00)_100.0%)] rounded-md shadow-[0.0px_4.0px_4.0px_0.0px_rgba(0,0,0,0.25)] text-white text-lg font-semibold px-4 py-1 mb-2">
              220.00
            </div>
            <div className="bg-white text-gray-800 text-lg font-medium px-4 py-2 mb-2 rounded-md">
              Ground Nut Soap
            </div>
          </div>
        </div>
      </div>

      
       {/* Left Card: Caldillo de perro */}
      <div
        className="relative w-72 h-72 rounded-xl shadow-lg bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: "url('assets/images/products/harira.png')" }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black opacity-10 rounded-lg"></div>
        <div className="absolute inset-0 flex items-end p-4">
          <div className="flex flex-col">
            <div className="bg-[linear-gradient(70.28194355134258deg,rgba(2,98,98,1.00)_0.0%,rgba(4,200,200,1.00)_100.0%)] rounded-md shadow-[0.0px_4.0px_4.0px_0.0px_rgba(0,0,0,0.25)] text-white text-lg font-semibold px-4 py-1 mb-2">
              140.00
            </div>
            <div className="bg-white text-gray-800 text-lg font-medium px-4 py-2 mb-2 rounded-md">
              Harira
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Product;
