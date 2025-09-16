import React, { useState } from 'react';
import { FaPrint, FaArrowLeft } from 'react-icons/fa';

// Mock data for order history. In a real application, this would likely come from an API.
const ordersData = [
    {
        id: '#5253',
        orderCount: 12,
        tableNumber: 1,
        total: '5,160.00',
        details: {
            menu: [
                { name: 'Fried Chicken', quantity: 1, price: '350.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
            ],
            tableNumber: 1,
            totalPrice: '5,160.00',
            discountedPrice: '20.0%',
            discountName: 'John Doe',
            discountType: 'Senior C',
            dateOrdered: 'Sunday, November 5, 2017',
            paymentMode: 'Cash',
            orderStatus: 'Completed',
        },
    },
    {
        id: '#2136',
        orderCount: 8,
        tableNumber: 2,
        total: '2,950.00',
        details: {
            menu: [
                { name: 'Fried Chicken', quantity: 1, price: '350.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
            ],
            tableNumber: 2,
            totalPrice: '2,950.00',
            discountedPrice: '20.0%',
            discountName: 'John Doe',
            discountType: 'Senior C',
            dateOrdered: 'Sunday, November 5, 2017',
            paymentMode: 'Cash',
            orderStatus: 'Completed',
        },
    },
    {
        id: '#4095',
        orderCount: 5,
        tableNumber: 3,
        total: '730.00',
        details: {
            menu: [
                { name: 'Fried Chicken', quantity: 1, price: '350.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
            ],
            tableNumber: 3,
            totalPrice: '730.00',
            discountedPrice: '20.0%',
            discountName: 'John Doe',
            discountType: 'Senior C',
            dateOrdered: 'Sunday, November 5, 2017',
            paymentMode: 'Cash',
            orderStatus: 'Completed',
        },
    },
    {
        id: '#2118',
        orderCount: 15,
        tableNumber: 4,
        total: '1,438.00',
        details: {
            menu: [
                { name: 'Fried Chicken', quantity: 1, price: '350.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
            ],
            tableNumber: 4,
            totalPrice: '1,438.00',
            discountedPrice: '20.0%',
            discountName: 'John Doe',
            discountType: 'Senior C',
            dateOrdered: 'Sunday, November 5, 2017',
            paymentMode: 'Cash',
            orderStatus: 'Completed',
        },
    },
    {
        id: '#2138',
        orderCount: 9,
        tableNumber: 5,
        total: '1,408.00',
        details: {
            menu: [
                { name: 'Fried Chicken', quantity: 1, price: '350.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
            ],
            tableNumber: 5,
            totalPrice: '1,400.00',
            discountedPrice: '20.0%',
            discountName: 'John Doe',
            discountType: 'Senior C',
            dateOrdered: 'Sunday, November 5, 2017',
            paymentMode: 'Cash',
            orderStatus: 'Completed',
        },
    },
    {
        id: '#2158',
        orderCount: 32,
        tableNumber: 6,
        total: '1,238.00',
        details: {
            menu: [
                { name: 'Fried Chicken', quantity: 1, price: '350.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
                { name: 'Spicy Macaroni Pasta', quantity: 3, price: '120.00' },
            ],
            tableNumber: 6,
            totalPrice: '1,238.00',
            discountedPrice: '20.0%',
            discountName: 'John Doe',
            discountType: 'Senior C',
            dateOrdered: 'Sunday, November 5, 2017',
            paymentMode: 'Cash',
            orderStatus: 'Completed',
        },
    },
];

/**
 * Renders the detailed view of a selected order.
 * @param {object} props - The component props.
 * @param {object} props.details - The details of the order to display.
 * @param {function} props.onBack - Callback function to close the details view.
 */
const OrderDetails = ({ details, onBack }) => (
    <div className="bg-white grid grid-cols-3 border-t border-gray-200">
        {/* Order Menu Section: Displays the list of items in the order. */}
        <div className="p-4 border-r border-gray-200">
            <h3 className="font-semibold mb-4">Order Menu</h3>
            <div className="space-y-3 text-sm">
                {details.menu.map((item, index) => (
                    <div key={index} className="flex justify-between items-start">
                        <div>
                            <p>{item.name}</p>
                            <p className="text-teal-600">x {item.quantity}</p>
                        </div>
                        <p className="text-teal-600">{item.price}</p>
                    </div>
                ))}
            </div>
            <button className="mt-6 w-full flex items-center justify-center gap-2 py-2 border border-teal-600 rounded-lg text-teal-600 hover:bg-teal-50 transition-colors">
                <FaPrint />
                <span>Print Reciept</span>
            </button>
        </div>

        {/* Pricing & Discount Section: Shows table number, prices, and discount information. */}
        <div className="p-4 border-r border-gray-200 text-sm">
            <div className="flex justify-between mb-3"><span>Table Number</span> <span className="font-semibold">{details.tableNumber}</span></div>
            <div className="flex justify-between mb-3"><span>Total Price</span> <span className="text-teal-600 font-semibold">{details.totalPrice}</span></div>
            <div className="flex justify-between mb-3"><span>Discounted Price</span> <span className="text-red-500 font-semibold">{details.discountedPrice}</span></div>
            <div className="flex justify-between mb-3"><span>Discount Name</span> <span className="font-semibold">{details.discountName}</span></div>
            <div className="flex justify-between"><span>Discount Type</span> <span className="font-semibold">{details.discountType}</span></div>
        </div>

        {/* Order Info Section: Displays date, payment mode, status, and a back button. */}
        <div className="p-4 text-sm flex flex-col justify-between">
            <div>
                <div className="mb-4 text-right">
                    <p>Date Ordered</p>
                    <p className="font-semibold">{details.dateOrdered}</p>
                </div>
                <div className="mb-4 text-right">
                    <p>Mode of Payment</p>
                    <p className="text-teal-600 font-normal">{details.paymentMode}</p>
                </div>
                <div className="text-right">
                    <p>Order Detail</p>
                    <p className="text-teal-600 font-semibold">{details.orderStatus}</p>
                </div>
            </div>
            <div className="flex justify-end">
                <button onClick={onBack} className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
                    <FaArrowLeft />
                    <span>Back</span>
                </button>
            </div>
        </div>
    </div>
);

/**
 * Renders a single row in the order history list.
 * @param {object} props - The component props.
 * @param {object} props.order - The order data for the row.
 * @param {boolean} props.isSelected - Whether the row is currently selected.
 * @param {function} props.onSelect - Callback function to handle row selection.
 */
const OrderRow = ({ order, isSelected, onSelect }) => {
    const rowClasses = isSelected
        ? 'bg-teal-600 text-white'
        : 'bg-gray-50 hover:bg-gray-100 cursor-pointer';
    
    return (
        <div className={`grid grid-cols-12 items-center px-4 py-3 ${rowClasses} transition-colors`} onClick={onSelect}>
            <div className="col-span-4 flex items-center gap-4">
                <input type="checkbox" checked={isSelected} readOnly className={`form-checkbox h-5 w-5 rounded ${isSelected ? 'text-teal-500 bg-gray-700 border-gray-600' : 'text-teal-600'}`} />
                <span>Order {order.id}</span>
            </div>
            <div className="col-span-2">{order.orderCount}</div>
            <div className="col-span-3">{order.tableNumber ? `Table ${order.tableNumber}` : ''}</div>
            <div className="col-span-3 text-right">{order.total}</div>
        </div>
    );
};

/**
 * The main component for the Order History page.
 * It manages the state for selected orders and displays the list of orders.
 */
const OrderHistory = () => {
    // State to keep track of the currently selected order's ID.
    const [selectedOrderId, setSelectedOrderId] = useState(null);

    // Toggles the selection of an order. If the same order is clicked again, it deselects it.
    const handleSelectOrder = (orderId) => {
        setSelectedOrderId(prevId => prevId === orderId ? null : orderId);
    };

    return (
        <div className="pt-5 flex justify-center items-start">
            <div className="w-full max-w-5xl bg-gray-100 rounded-lg shadow-lg overflow-hidden">
                {/* Header for the order list table. */}
                <div className="grid grid-cols-12 items-center bg-teal-600 text-white px-4 py-3 font-semibold">
                    <div className="col-span-4">New Order</div>
                    <div className="col-span-2">Order Count</div>
                    <div className="col-span-3">Table Number</div>
                    <div className="col-span-3 text-right">Total</div>
                </div>

                {/* Container for the scrollable list of orders. */}
                <div className="max-h-[80vh] overflow-y-auto">
                    {/* Maps over the orders data to render each order row. */}
                    {ordersData.map((order, index) => (
                        <div key={index} className="border-b border-gray-200">
                            <OrderRow
                                order={order}
                                isSelected={selectedOrderId === order.id}
                                onSelect={() => handleSelectOrder(order.id)}
                            />
                            {/* Conditionally renders the OrderDetails component if an order is selected. */}
                            {selectedOrderId === order.id && order.details && (
                                <OrderDetails details={order.details} onBack={() => setSelectedOrderId(null)} />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OrderHistory;