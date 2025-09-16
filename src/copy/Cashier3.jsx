import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Cashier2 from '../pages/CashierMenu';

// The main App component for the restaurant order system
const Cashier3 = () => {
    // Initial state for the order items
    const [orderItems, setOrderItems] = useState([
        { id: 1, name: 'Carbonara', price: 60.00, quantity: 12, checked: true },
        { id: 2, name: 'Spaghetti', price: 55.00, quantity: 5, checked: false },
        { id: 3, name: 'Fried Chicken', price: 280.00, quantity: 1, checked: false },
        { id: 4, name: 'Cheese Burger', price: 30.00, quantity: 1, checked: false },
        { id: 5, name: 'Spicy Macaroni Pasta', price: 160.00, quantity: 3, checked: false },
        { id: 6, name: 'Cooked Pasta with Greeves', price: 170.00, quantity: 2, checked: false },
    ]);
    
    // State for discount and member status
    const [isDiscounted, setIsDiscounted] = useState(false);
    const [isMember, setIsMember] = useState(false);

    // Function to handle quantity change
    const handleQuantityChange = (id, change) => {
        setOrderItems(currentItems =>
            currentItems.map(item =>
                item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item
            )
        );
    };

    // Function to handle checkbox change
    const handleCheckboxChange = (id) => {
        setOrderItems(currentItems =>
            currentItems.map(item =>
                item.id === id ? { ...item, checked: !item.checked } : item
            )
        );
    };

    // Calculate subtotal
    const subtotal = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    // Calculate total based on discounts
    const total = isDiscounted ? subtotal * 0.80 : subtotal;

    return (
        
        <div className="min-h-screen pt-4 bg-teal-50">

          
            <div className="w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
                {/* Header Section */}
                <div className="bg-teal-700 text-white p-1 rounded-t-2xl">
                    <div className="flex justify-between items-center text-sm font-bold mb-1">
                        <span className="w-1/3 text-center">New Order</span>
                        <span className="w-1/3 text-center">Table Number</span>
                        <span className="w-1/3 text-center">Payment Method</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-300">
                        <span className="w-1/3 text-center">Sunday, November 5, 2017</span>
                        <span className="w-1/3 text-center">32</span>
                        <span className="w-1/3 text-center">Cash</span>
                    </div>
                </div>

                {/* Order List Container */}
                <div className="p-4">
                    {/* List Header */}
                    
                    <div className="grid grid-cols-12 gap-4 text-sm text-slate-500 font-semibold mb-2">
                        <span className="col-span-2">Delete</span>
                        <span className="col-span-5">Product Name</span>
                        <span className="col-span-3">Quantity</span>
                        <span className="col-span-2">Total</span>
                    </div>

                    {/* Scrollable list of items */}
                    <div className="custom-scrollbar-y max-h-96 overflow-y-auto pr-4">
                        {orderItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center p-3 my-1 bg-gray-50 rounded-lg shadow-sm">
                                <div className="w-5 h-5 flex-shrink-0">
                                    <input
                                        type="checkbox"
                                        className="w-full h-full text-teal-500 rounded-sm border-gray-300 focus:ring-teal-500"
                                        checked={item.checked}
                                        onChange={() => handleCheckboxChange(item.id)}
                                    />
                                </div>
                                <div className="w-1/3">
                                    <div className="font-semibold text-gray-800 text-sm">{item.name}</div>
                                    <div className="text-slate-600 text-sm">{item.price.toFixed(2)}</div>
                                </div>
                                {/* Quantity Control with Arrows */}
                                <div className="flex items-center rounded-xl shadow-lg border border-gray-300 overflow-hidden">
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        min="1"
                                        readOnly
                                        className="quantity-spinner w-16 text-center text-sm font-medium bg-white text-gray-800 border-none"
                                    />
                                    <div className="flex flex-col bg-emerald-700 rounded-r-xl border-none">
                                        <button
                                            className="h-4 w-4 flex items-center justify-center text-white text-base bg-emerald-700 transition duration-200 hover:bg-emerald-800"
                                            onClick={() => handleQuantityChange(item.id, 1)}
                                        >
                                            <i className="fa-solid fa-chevron-up"></i>
                                        </button>
                                        <div className="border-t border-gray-400 opacity-50"></div>
                                        <button
                                            className="h-4 w-4 flex items-center justify-center text-white text-base bg-emerald-700 transition duration-200 hover:bg-emerald-800"
                                            onClick={() => handleQuantityChange(item.id, -1)}
                                        >
                                            <i className="fa-solid fa-chevron-down"></i>
                                        </button>
                                    </div>
                                </div>
                                <div className="ml-4 font-bold text-teal-700 text-sm">
                                    {(item.price * item.quantity).toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Subtotal and Discount Section */}
                <div className="p-6 border-t-2 border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-gray-700 font-semibold">Subtotal</span>
                        <span className="text-gray-700 font-semibold">{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex flex-col space-y-2 text-sm text-slate-600 mb-6">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 text-teal-600 rounded-sm border-gray-300 focus:ring-teal-500 mr-2"
                                    checked={isDiscounted}
                                    onChange={() => setIsDiscounted(!isDiscounted)}
                                />
                                <span>Discounted</span>
                            </div>
                            <span className="text-red-500 font-bold">-20%</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 text-teal-600 rounded-sm border-gray-300 focus:ring-teal-500 mr-2"
                                    checked={isMember}
                                    onChange={() => setIsMember(!isMember)}
                                />
                                <span>Member</span>
                            </div>
                            <span>0</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    className="w-4 h-4 text-teal-600 rounded-sm border-gray-300 focus:ring-teal-500 mr-2"
                                />
                                <span>No Discount</span>
                            </div>
                            <span>0</span>
                        </div>
                    </div>
                    <div className="flex justify-between items-center text-xl font-bold border-t-2 pt-4">
                        <span className="text-gray-700">TOTAL</span>
                        <span className="text-black">{total.toFixed(2)}</span>
                    </div>
                </div>

                {/* Button Section */}
                <div className="p-6 bg-gray-100 flex flex-col items-center justify-between space-y-4 md:flex-row md:space-x-4 md:space-y-0">
                    <div className="flex flex-col space-y-2 w-full">
                        {/* Print Receipt Button */}
                        <button className="flex items-center justify-center space-x-2 px-6 py-3 rounded-lg border-2 border-teal-700 text-teal-700 font-semibold w-full transition duration-200 hover:bg-teal-50">
                            <i className="fa-solid fa-print"></i>
                            <span>Print Reciept</span>
                        </button>
                        {/* Cancel Order Button */}
                        <button className="flex items-center justify-center space-x-2 px-6 py-3 rounded-lg border-2 border-slate-600 text-slate-600 font-semibold w-full transition duration-200 hover:bg-gray-200">
                            <i className="fa-solid fa-arrow-right-from-bracket"></i>
                            <span>Cancel Order</span>
                        </button>
                    </div>
                    {/* Pay Now Button */}
                    <button className="flex items-center justify-center space-x-2 px-6 py-3 rounded-lg text-white font-semibold w-full bg-green-700 transition duration-200 hover:bg-green-800 shadow-xl shadow-green-500/50">
                        <i className="fa-solid fa-dollar-sign text-white"></i>
                        <span>Pay Now</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cashier3;
