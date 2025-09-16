import React from 'react';
import { Link } from 'react-router-dom';

// The main App component which renders the Cashier UI.
const CashierMenu = () => {

    // Inline style object for the grayscale effect on the icon.
    // This is an alternative to a custom CSS class.
    const grayIconStyle = {
        filter: 'grayscale(100%)'
    };

    return (
        <div className="flex items-start justify-center font-inter">
            <div className="space-y-6 max-w-4xl w-full">
                {/* Top Cashier Header */}
                <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-200 flex flex-col sm:flex-row items-center md:space-x-4">
                    <h1 className="md:text-[40px] sm:text-5xl font-light text-green-800 mb-4 md:mb-0">Cashier</h1>
                    <div className="h-px w-full bg-gray-300 my-4 sm:h-16 sm:w-px sm:my-0"></div>
                    <div className="flex-1 flex justify-center sm:justify-start">
                        <div className="flex items-center space-x-2 bg-white rounded-lg p-2 shadow-md border border-gray-200 cursor-pointer hover:bg-gray-50 transition-all duration-300">
                            <div className="bg-white">
                                <img src="assets/discount.png" alt="Add Discount" className="h-6 w-6" />
                            </div>
                            <span className="md:text-sm sm:text-xl font-medium text-gray-700">Add Discount</span>
                        </div>
                    </div>
                </div>

                {/* Main Grid of Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {/* Search Order */}
                    <div className="bg-white rounded-md p-1 shadow-md border border-gray-200 flex items-center justify-center sm:justify-start space-x-4 cursor-pointer hover:bg-gray-50 transition-all duration-300">
                        <img src="assets/search-order.png" alt="Search Order" className="h-5 w-5" />
                        <span className="md:text-xs sm:text-2xl font-medium text-gray-700">Search Order</span>
                    </div>
                    
                    {/* Processing Orders */}
                    <div className="bg-white rounded-md p-1 shadow-md border border-gray-200 flex items-center justify-center sm:justify-start space-x-4 cursor-pointer hover:bg-gray-50 transition-all duration-300">
                        <img src="assets/processing-order.png" alt="Processing Orders" className="h-5 w-5" />
                        <span className="md:text-xs sm:text-2xl font-medium text-gray-700">Processing Orders</span>
                    </div>
                    
                    {/* Set Table */}
                    <div className="bg-white rounded-md p-1 shadow-md border border-gray-200 flex items-center justify-center sm:justify-start space-x-4 cursor-pointer hover:bg-gray-50 transition-all duration-300">
                        <img src="assets/set-table.png" alt="Set Table" className="h-5 w-5" />
                        <span className="md:text-xs sm:text-2xl font-medium text-gray-700">Set Table</span>
                    </div>
                    
                    {/* New Orders */}
                    <div className="bg-white rounded-md p-1 shadow-md border border-gray-200 flex items-center justify-center sm:justify-start space-x-4 cursor-pointer hover:bg-gray-50 transition-all duration-300">
                        <img src="assets/new-order.png" alt="New Orders" className="h-5 w-5" />
                        <span className="md:text-xs sm:text-2xl font-medium text-gray-700">New Orders</span>
                    </div>
                    
                    {/* Place Order */}
                    <div className="bg-white rounded-md p-1 shadow-md border border-gray-200 flex items-center justify-center sm:justify-start space-x-4 cursor-pointer hover:bg-gray-50 transition-all duration-300">
                        <img src="assets/place-order.png" alt="Place Order" className="h-5 w-5" />
                        <span className="md:text-xs sm:text-2xl font-medium text-gray-700"><Link to="placeorder">Place Order</Link></span>
                    </div>
                    
                    {/* History */}
                    <div className="bg-white rounded-md p-1 shadow-md border border-gray-200 flex items-center justify-center sm:justify-start space-x-4 cursor-pointer hover:bg-gray-50 transition-all duration-300">
                        <img src="assets/history.png" alt="History" className="h-5 w-5" />
                        <span className="md:text-xs sm:text-2xl font-medium text-gray-700">History</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CashierMenu;
