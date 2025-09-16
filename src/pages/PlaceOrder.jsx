import React, { useState } from 'react';
import { FaPrint, FaDollarSign, FaAngleUp, FaAngleDown } from 'react-icons/fa';
import { FiLogOut } from 'react-icons/fi';

const initialItems = [
    { id: 1, name: 'Carbonara', price: 60.00, quantity: 12 },
    { id: 2, name: 'Spaghetti', price: 55.00, quantity: 5 },
    { id: 3, name: 'Fried Chicken', price: 280.00, quantity: 1 },
    { id: 4, name: 'Cheese Burger', price: 30.00, quantity: 1 },
    { id: 5, name: 'Spicy Macaroni Pasta', price: 160.00, quantity: 3 },
    { id: 6, name: 'Cooked Pasta with Greeves', price: 170.00, quantity: 1 },
];

const QuantityInput = ({ value, onIncrease, onDecrease }) => {
    return (
        <div className="flex border border-gray-300 rounded overflow-hidden shadow-md">
            <input type="text" readOnly value={value} className="w-[30px] text-center border-none p-2 text-base outline-none" />
            <div className="flex flex-col bg-[#25a092]">
                <button onClick={onIncrease} className="border-none bg-transparent text-white cursor-pointer px-1.5 py-0.5 flex items-center justify-center">
                    <FaAngleUp />
                </button>
                <button onClick={onDecrease} className="border-none bg-transparent text-white cursor-pointer px-1.5 py-0.5 flex items-center justify-center">
                    <FaAngleDown />
                </button>
            </div>
        </div>
    );
};

const PlaceOrder = () => {
    const [orderItems, setOrderItems] = useState(initialItems);
    const [discountType, setDiscountType] = useState('discounted');

    const handleQuantityChange = (id, delta) => {
        setOrderItems(orderItems.map(item =>
            item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
        ));
    };

    const subtotal = orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const discountPercentage = discountType === 'discounted' ? 0.20 : 0;
    const discountAmount = subtotal * discountPercentage;
    const total = subtotal - discountAmount;

    return (
        <div className="bg-[#e0f2e9] min-h-screen flex justify-center items-center font-sans pt-5">
            <div className="w-full max-w-3xl bg-white rounded-lg shadow-lg flex flex-col">
                <header className="bg-[#1f7a70] text-white p-4 sm:p-6 flex justify-between rounded-t-lg">
                    <div>
                        <h2 className="m-0 text-base font-normal">New Order</h2>
                        <p className="m-0 text-sm opacity-90">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                    <div>
                        <h2 className="m-0 text-base font-normal">Table Number</h2>
                        <p className="m-0 text-sm opacity-90">32</p>
                    </div>
                    <div>
                        <h2 className="m-0 text-base font-normal">Payment Method</h2>
                        <p className="m-0 text-sm opacity-90">Cash</p>
                    </div>
                </header>

                <main className="px-6 flex-1">
                    <div className="flex justify-between py-4 border-b border-gray-200 text-gray-500 text-sm font-bold">
                        <span className="flex-[0.5]">Delete</span>
                        <span className="flex-[3]">Product Name</span>
                        <span className="flex-[1.5] text-center">Quantity</span>
                        <span className="flex-1 text-right">Total</span>
                    </div>

                    <div className="max-h-[300px] overflow-y-auto pr-2.5">
                        {orderItems.map(item => (
                            <div key={item.id} className="flex items-center py-4 border-b border-gray-200">
                                <div className="flex-[0.5] flex items-center">
                                    <input type="checkbox" className="w-5 h-5 accent-[#1f7a70]" />
                                </div>
                                <div className="flex-[3]">
                                    <div className="font-bold text-base">{item.name}</div>
                                    <div className="text-gray-500 text-sm">{item.price.toFixed(2)}</div>
                                </div>
                                <div className="flex-[1.5] flex justify-center items-center">
                                    <QuantityInput
                                        value={item.quantity}
                                        onIncrease={() => handleQuantityChange(item.id, 1)}
                                        onDecrease={() => handleQuantityChange(item.id, -1)}
                                    />
                                </div>
                                <div className="flex-1 text-right text-[#1f7a70] font-bold text-base">
                                    {(item.price * item.quantity).toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>
                </main>

                <footer className="bg-[#f8fdfc] p-6 rounded-b-lg border-t border-gray-200 shadow-[0_-4px_10px_-5px_rgba(0,0,0,0.05)]">
                    <div className="bg-[#f8fdfc] p-5 rounded-lg border border-gray-500 shadow-[0_-4px_10px_-5px_rgba(0,0,0,0.05)]">

                    
                    <div className="mb-6">
                        <div className="flex justify-between mb-3 text-sm text-gray-700">
                            <span>Subtotal</span>
                            <span>{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between mb-3 text-sm text-gray-700">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" checked={discountType === 'discounted'} onChange={() => setDiscountType('discounted')} className="w-5 h-5 accent-[#1f7a70]" />
                                Discounted
                            </label>
                            <span className="text-red-500">-20%</span>
                        </div>
                        <div className="flex justify-between mb-3 text-sm text-gray-700">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" checked={discountType === 'member'} onChange={() => setDiscountType('member')} className="w-5 h-5 accent-[#1f7a70]" />
                                Member
                            </label>
                            <span>0</span>
                        </div>
                        <div className="flex justify-between mb-3 text-sm text-gray-700">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" checked={discountType === 'none'} onChange={() => setDiscountType('none')} className="w-5 h-5 accent-[#1f7a70]" />
                                No Discount
                            </label>
                            <span>0</span>
                        </div>
                        <div className="flex justify-between text-2xl font-bold mt-4 pt-4 border-t border-gray-200">
                            <span className="text-[#1f7a70]">TOTAL</span>
                            <span>{total.toFixed(2)}</span>
                        </div>
                    </div>
                    <div className="flex justify-between items-center">
                        <div className="flex flex-col gap-3">
                            <button className="py-3 px-6 text-base rounded-lg border-2 border-[#1f7a70] cursor-pointer flex items-center justify-center font-bold bg-white text-[#1f7a70]">
                                <FaPrint className="mr-2" /> Print Reciept
                            </button>
                            <button className="py-3 px-6 text-base rounded-lg border-2 border-[#1f7a70] cursor-pointer flex items-center justify-center font-bold bg-white text-[#1f7a70]">
                                <FiLogOut className="mr-2" /> Cancel Order
                            </button>
                        </div>
                        <button className="py-3 px-6 text-base rounded-lg border-none cursor-pointer flex items-center justify-center font-bold bg-[#2a8c2a] text-white shadow-lg">
                            <FaDollarSign className="mr-2" /> Pay Now
                        </button>
                    </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default PlaceOrder;
