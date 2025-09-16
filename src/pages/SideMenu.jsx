import React, { useState } from 'react';
// Removed lucide-react imports as we will use custom image icons
// import { UtensilsCrossed, GlassWater, Popcorn, Coffee, Package, MessageSquare, Settings } from 'lucide-react';

export default function Base() {
  // State to keep track of the currently selected main category
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Define all menu items with their subcategories
  const allMenuItems = [
    {
      name: 'Foods',
      imageSrc: 'assets/images/sidebar/foods.png',
      subcategories: [
        'Soups', 'Salads', 'Sandwiches', 'Main Courses', 'Appetizers', 'Desserts',
        'Breakfast Items', 'Lunch Specials', 'Dinner Entrees', 'Kids Meals',
        'Vegetarian Options', 'Vegan Options', 'Gluten-Free', 'Low Carb', 'High Protein'
      ]
    },
    {
      name: 'Drinks',
      imageSrc: 'assets/images/sidebar/drinks.png',
      subcategories: [
        'Water', 'Juices', 'Sodas', 'Smoothies', 'Milkshakes', 'Teas', 'Coffee Drinks',
        'Iced Beverages', 'Hot Chocolates', 'Energy Drinks'
      ]
    },
    {
      name: 'Snacks',
      imageSrc: 'assets/images/sidebar/snacks.png',
      subcategories: [
        'Chips', 'Nuts', 'Fruit', 'Granola Bars', 'Cookies', 'Muffins', 'Pastries',
        'Yogurt', 'Cheese Sticks', 'Popcorn'
      ]
    },
    {
      name: 'Coffee',
      imageSrc: 'assets/images/sidebar/coffee.png',
      subcategories: [
        'Espresso', 'Latte', 'Cappuccino', 'Americano', 'Mocha', 'Macchiato',
        'Cold Brew', 'Frappuccino', 'Decaf Coffee', 'Flavored Coffee'
      ]
    },
    {
      name: 'Package',
      imageSrc: 'assets/images/sidebar/package.png',
      subcategories: [
        'Family Packs', 'Party Bundles', 'Meal Prep Kits', 'Subscription Boxes',
        'Gift Vouchers', 'Custom Packages'
      ]
    },
  ];

  // Find the subcategories for the selected category
  const currentSubcategories = selectedCategory
    ? allMenuItems.find(item => item.name === selectedCategory)?.subcategories || []
    : [];

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Top Header Section - White background, spans full width */}
      <header className="p-6 flex items-center justify-center bg-white border-b border-gray-200 shadow-sm">
        <img
          src="assets/images/vector_15.svg" // Placeholder for your Nutri-Soup logo
          alt="Nutri-Soup Logo"
          className="h-10 w-10 mr-3 rounded-full"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/40x40/ffffff/000000?text=NS"; }} // Fallback
        />
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-red-700">Nutri-Soup</h1>
          <p className="text-xs text-gray-600">Best soup in the country</p>
        </div>
      </header>

      {/* Main Content Area - Contains Sidebar and the main display */}
      <div className="flex flex-1">
        {/* Sidebar Component - Pass allMenuItems, selectedCategory, and setSelectedCategory */}
        <Sidebar
          menuItems={allMenuItems}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {/* Right Half - Main content area for subcategories, explicitly white and scrollable */}
        {/* Added h-[500px] to match sidebar height and ensured overflow-y-auto */}
        <main className="flex-1 p-8 bg-white h-[500px] overflow-y-auto">
          {selectedCategory ? (
            // Changed to a flex column for vertical list and added space-y for spacing
            <div className="flex flex-col space-y-4">
              {currentSubcategories.length > 0 ? (
                currentSubcategories.map((sub, index) => (
                  <SubcategoryItem key={index} name={sub} />
                ))
              ) : (
                <p className="text-gray-600 text-center">No subcategories found for {selectedCategory}.</p>
              )}
            </div>
          ) : (
            <h2 className="text-3xl font-bold text-gray-800 text-center"></h2>
          )}
        </main>
      </div>

      {/* Bottom Section - Customer Messages, Settings, System Version */}
      <footer className="p-4 bg-white">
        {/* Customer Messages Bar - Green and rounded, now spans full width of footer */}
        <div className="bg-gradient-to-r from-teal-500 to-teal-700 text-white flex items-center justify-center p-3 rounded-xl shadow-md cursor-pointer mb-4">
          <img
            src="assets/images/vector_16.svg"
            alt="Customer Messages Icon"
            className="h-6 w-6 mr-3"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/24x24/ffffff/000000?text=Msg"; }}
          />
          <span className="text-lg font-medium">Customer Messages</span>
        </div>

        {/* Settings and System Version - now left-aligned within the footer's padding */}
        <div className="flex flex-col items-center py-2">
          <div className="flex items-center text-gray-700 cursor-pointer hover:text-teal-600 transition-colors duration-200 mb-2">
            <img
              src="assets/images/sidebar/settings.png"
              alt="Settings Icon"
              className="h-5 w-5 mr-2"
              onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/20x20/888888/ffffff?text=Set"; }}
            />
            <span className="text-base">Settings</span>
          </div>
          <p className="text-xs text-gray-500">System Version: V. 00010.b</p>
        </div>
      </footer>
    </div>
  );
}

// Sidebar Component
function Sidebar({ menuItems, selectedCategory, setSelectedCategory }) {
  return (
    <nav className="w-[135px] h-full bg-gradient-to-br from-teal-500 to-teal-700 text-white flex flex-col rounded-r-3xl shadow-lg overflow-y-auto direction-rtl">
      <div className="py-6 space-y-4 direction-ltr">
        {menuItems.map((item, index) => (
          <SidebarItem
            key={`main-${index}`}
            name={item.name}
            imageSrc={item.imageSrc}
            isSelected={selectedCategory === item.name} // Pass isSelected prop
            onClick={() => setSelectedCategory(item.name)} // Handle click to set selected category
          />
        ))}
      </div>
    </nav>
  );
}

// Helper component for individual sidebar main items
function SidebarItem({ name, imageSrc, isSelected, onClick }) {
  return (
    <div
      className={`flex flex-col items-center p-3 mx-4 rounded-xl cursor-pointer transition-colors duration-200
        ${isSelected ? 'bg-white text-teal-700' : 'hover:bg-white hover:text-teal-700'}
      `}
      onClick={onClick}
    >
      <img
        src={imageSrc}
        alt={name}
        className="h-6 w-6 mb-2"
        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/24x24/ffffff/000000?text=X"; }}
      />
      <span className="text-sm font-medium text-center">{name}</span>
    </div>
  );
}

// Re-introduced and modified Helper component for individual subcategory items
function SubcategoryItem({ name }) {
  // Using a generic placeholder icon for subcategories
  const genericIconSrc = "https://placehold.co/24x24/cccccc/000000?text=Sub"; // Placeholder for subcategory icon
  return (
    <div className="flex flex-col items-center p-3 bg-gray-100 rounded-lg shadow-sm text-gray-700 cursor-pointer transition-colors duration-200 w-full max-w-xs mx-auto
      hover:bg-gradient-to-br hover:from-teal-500 hover:to-teal-700 hover:text-white"> {/* Added hover styles */}
      <img
        src={genericIconSrc}
        alt={name}
        className="h-6 w-6 mb-2"
        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/24x24/cccccc/000000?text=X"; }}
      />
      <span className="text-sm font-medium text-center">{name}</span>
    </div>
  );
}
