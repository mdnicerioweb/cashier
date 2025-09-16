import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { BsBookmarkPlus } from 'react-icons/bs';
import { MdOutlineAddShoppingCart } from 'react-icons/md';

const categories = [
    'Gluten and Dairy',
    'Vegetarian',
    'Dairy Free',
    'Vegan & Gluten Free',
    'Seafood',
    'Gluten Free',
    'Vegan',
];

const allProducts = [
    { name: 'Abula', price: '280.00', image: 'assets/images/products/abula.png', category: 'Gluten and Dairy' },
    { name: 'Aguadito', price: '180.00', image: 'assets/images/products/aguadito.png', category: 'Seafood' },
    { name: 'Bob chorbo', price: '230.00', image: 'assets/images/products/bob-chorbo.png', category: 'Gluten and Dairy' },
    { name: 'Caldillo de perro', price: '120.00', image: 'assets/images/products/caldillo.png', category: 'Seafood' },
    { name: 'Harira', price: '130.00', image: 'assets/images/products/harira.png', category: 'Vegan' },
    { name: 'Fabada Asturiana', price: '90.00', image: 'assets/images/products/fabada.png', category: 'Gluten and Dairy' },
    { name: 'Veggie Soup', price: '110.00', image: 'assets/images/products/aguadito.png', category: 'Vegetarian' },
    { name: 'Tofu Salad', price: '150.00', image: 'assets/images/products/harira.png', category: 'Vegetarian' },
    { name: 'Almond Soup', price: '140.00', image: 'assets/images/products/abula.png', category: 'Dairy Free' },
    { name: 'Soy Delight', price: '160.00', image: 'assets/images/products/bob-chorbo.png', category: 'Dairy Free' },
    { name: 'Quinoa Bowl', price: '190.00', image: 'assets/images/products/caldillo.png', category: 'Vegan & Gluten Free' },
    { name: 'Lentil Stew', price: '170.00', image: 'assets/images/products/fabada.png', category: 'Vegan & Gluten Free' },
    { name: 'Rice Pasta', price: '180.00', image: 'assets/images/products/aguadito.png', category: 'Gluten Free' },
    { name: 'GF Bread', price: '70.00', image: 'assets/images/products/harira.png', category: 'Gluten Free' },
    { name: 'Vegan Stew', price: '200.00', image: 'assets/images/products/abula.png', category: 'Vegan' },
];

const ProductCard = ({ product }) => (
    <div className="group relative overflow-hidden rounded-2xl">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-teal-800 group-hover:bg-opacity-70 transition-all duration-300">
            <div className="absolute bottom-4 left-4">
                <div className="bg-teal-600 text-white px-3 py-1 rounded-t-md group-hover:opacity-0 transition-opacity duration-300">
                    {product.price}
                </div>
                <div className="bg-white text-gray-800 px-3 py-1 rounded-b-md group-hover:opacity-0 transition-opacity duration-300">
                    {product.name}
                </div>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-xl font-semibold">{product.name}</h3>
                <p className="text-lg mb-4">{product.price}</p>
                <button className="bg-white text-teal-800 font-bold py-2 px-6 rounded-lg flex items-center gap-2">
                    ADD <MdOutlineAddShoppingCart size={20} />
                </button>
            </div>
        </div>
    </div>
);

const ProductMenu = () => {
    const [activeCategory, setActiveCategory] = useState('Vegan & Gluten Free');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = allProducts.filter(product =>
        product.category === activeCategory &&
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-[#e0f2e9] min-h-screen p-0 font-sans">
            <div className="mx-auto">
                <header className="flex justify-between items-center mb-6">
                    <div className="relative w-1/3">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search Menu"
                            className="w-full bg-white rounded-full py-3 pl-12 pr-4 text-gray-700 focus:outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="bg-green-800 text-white font-semibold py-3 px-6 rounded-lg flex items-center gap-3">
                        <BsBookmarkPlus size={20} />
                        Add-ons
                    </button>
                </header>

                <div className="bg-white rounded-full p-1 flex items-center mb-8 shadow-sm overflow-x-auto">
                    {categories.map((category, index) => (
                        <React.Fragment key={category}>
                            <button
                                onClick={() => setActiveCategory(category)}
                                className={`flex-1 text-center py-2 px-4 border-none transition-all duration-300 whitespace-nowrap ${
                                    activeCategory === category
                                        ? 'text-green-800 font-semibold'
                                        : 'text-gray-500'
                                }`}
                            >
                                {category}
                            </button>
                            {index < categories.length - 1 && <div className="h-6 w-px bg-gray-200"></div>}
                        </React.Fragment>
                    ))}
                </div>

                <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.name} product={product} />
                    ))}
                </main>
            </div>
        </div>
    );
};

export default ProductMenu;