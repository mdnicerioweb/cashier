import React, { useState, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';

const initialOrders = [
    {
        id: 5253,
        tableNumber: 24,
        status: 'completed',
        items: [
            { name: 'Fried Chicken', quantity: 3, status: 'ready' },
            { name: 'Spicy Macaroni Pasta', quantity: 3, status: 'ready' },
            { name: 'Aguadito', quantity: 3, status: 'ready' },
            { name: 'Caldillo de perro', quantity: 2, status: 'ready' },
        ],
        createdAt: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
    },
    {
        id: 2136,
        tableNumber: 10,
        status: 'late',
        items: [
            { name: 'Fried Chicken', quantity: 3, status: 'ready' },
            { name: 'Spicy Macaroni Pasta', quantity: 3, status: 'ready' },
            { name: 'Spicy Macaroni Pasta', quantity: 3, status: 'ready' },
            { name: 'Spicy Macaroni Pasta', quantity: 3, status: 'ready' },
            { name: 'Aguadito', quantity: 3, status: 'processing' },
            { name: 'Caldillo de perro', quantity: 2, status: 'processing' },
        ],
        createdAt: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    },
    {
        id: 2191,
        tableNumber: 18,
        status: 'processing',
        items: [
            { name: 'Fried Chicken', quantity: 3, status: 'processing' },
            { name: 'Spicy Macaroni Pasta', quantity: 3, status: 'processing' },
            { name: 'Aguadito', quantity: 3, status: 'processing' },
            { name: 'Caldillo de perro', quantity: 2, status: 'processing' },
        ],
        createdAt: new Date(Date.now() - 30 * 1000), // 30 seconds ago
    },
        {
        id: 5213,
        tableNumber: 34,
        status: 'completed',
        items: [
            { name: 'Fried Chicken', quantity: 3, status: 'ready' },
            { name: 'Spicy Macaroni Pasta', quantity: 3, status: 'ready' },
            { name: 'Aguadito', quantity: 3, status: 'ready' },
            { name: 'Caldillo de perro', quantity: 2, status: 'ready' },
        ],
        createdAt: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
    },
    {
        id: 2116,
        tableNumber: 14,
        status: 'late',
        items: [
            { name: 'Fried Chicken', quantity: 3, status: 'ready' },
            { name: 'Spicy Macaroni Pasta', quantity: 3, status: 'ready' },
            { name: 'Spicy Macaroni Pasta', quantity: 3, status: 'ready' },
            { name: 'Spicy Macaroni Pasta', quantity: 3, status: 'ready' },
            { name: 'Aguadito', quantity: 3, status: 'processing' },
            { name: 'Caldillo de perro', quantity: 2, status: 'processing' },
        ],
        createdAt: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    },
    {
        id: 2189,
        tableNumber: 28,
        status: 'processing',
        items: [
            { name: 'Fried Chicken', quantity: 3, status: 'processing' },
            { name: 'Spicy Macaroni Pasta', quantity: 3, status: 'processing' },
            { name: 'Aguadito', quantity: 3, status: 'processing' },
            { name: 'Caldillo de perro', quantity: 2, status: 'processing' },
        ],
        createdAt: new Date(Date.now() - 30 * 1000), // 30 seconds ago
    },

];

const getStatusInfo = (status, timeDiff) => {
    const totalSeconds = Math.abs(Math.floor(timeDiff / 1000));
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');

    switch (status) {
        case 'completed':
            return { color: 'bg-green-600', time: '--:--:--' };
        case 'processing':
            return { color: 'bg-orange-500', time: `+00:${minutes}:${seconds}` };
        case 'late':
            return { color: 'bg-red-600', time: `-00:${minutes}:${seconds}` };
        default:
            return { color: 'bg-gray-500', time: 'N/A' };
    }
};

const OrderItem = ({ order, expanded, onToggle }) => {
    const [timeDiff, setTimeDiff] = useState(Date.now() - order.createdAt);

    useEffect(() => {
        if (order.status !== 'completed') {
            const interval = setInterval(() => {
                const newTimeDiff = Date.now() - order.createdAt;
                setTimeDiff(newTimeDiff);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [order.status, order.createdAt]);

    const timeLimit = 60 * 1000; // 1 minute
    const effectiveStatus = order.status === 'processing' && timeDiff > timeLimit ? 'late' : order.status;
    const { color, time } = getStatusInfo(effectiveStatus, timeDiff > timeLimit ? timeDiff - timeLimit : timeDiff);

    const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);
    const readyItems = order.items.filter(item => item.status === 'ready');
    const processingItems = order.items.filter(item => item.status === 'processing');

    return (
        <div className="mb-3">
            <div
                className={`flex items-center justify-between p-4 rounded-t-lg text-white font-semibold cursor-pointer ${color}`}
                onClick={onToggle}
            >
                <div className="flex items-center gap-4">
                    <ChevronDown className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
                    <span>Order #{order.id}</span>
                </div>
                <span>{totalItems}</span>
                <span>Table {order.tableNumber}</span>
                <span className="font-mono w-28 text-right">{time}</span>
            </div>
            {expanded && (
                <div className="bg-gray-100 p-4 rounded-b-lg shadow-inner">
                    <div className="grid grid-cols-[2fr_1fr_2fr] gap-x-4">
                        {/* Headers */}
                        <h3 className="text-base font-bold text-green-700 mb-2">Ready</h3>
                        <h3 className="text-base font-bold text-green-700 mb-2">Order Count</h3>
                        <div className="border-l pl-4">
                            <h3 className="text-base font-bold text-green-700 mb-2">Still Processing</h3>
                        </div>

                        {/* Content */}
                        <div className="col-span-1">
                            {readyItems.map((item, index) => (
                                <div key={index} className="py-2 border-b">
                                    {item.name}
                                </div>
                            ))}
                        </div>
                        <div className="col-span-1">
                            {readyItems.map((item, index) => (
                                <div key={index} className="py-2 border-b">
                                    x {item.quantity}
                                </div>
                            ))}
                        </div>
                        <div className="col-span-1 border-l pl-4">
                            {processingItems.map((item, index) => (
                                <div key={index} className="py-2 border-b flex justify-between">
                                    <span>{item.name}</span>
                                    <span>x {item.quantity}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const ProcessingOrder = () => {
    const [orders, setOrders] = useState(initialOrders);
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedOrderId, setExpandedOrderId] = useState('null');

    const handleToggle = (orderId) => {
        setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
    };

    const filteredOrders = orders.filter(order =>
        order.tableNumber.toString().includes(searchTerm)
    );

    return (
        <div className="mt-5 font-sans">
            <div className="max-w-4xl mx-auto">
                <header className="bg-[#008080] text-white p-4 rounded-t-lg grid grid-cols-4 items-center font-bold">
                    <div className="col-span-1">New Order</div>
                    <div className="col-span-1">Order Count</div>
                    <div className="col-span-1">Table Number</div>
                    <div className="col-span-1">Order Time</div>
                </header>

                <main className="p-4 bg-white shadow-lg">
                    <div className="relative mb-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Please Type the Table Number"
                            className="w-1/2 pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008080]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="max-h-[75vh] overflow-y-auto pr-2">
                        {filteredOrders.map(order => (
                            <OrderItem
                                key={order.id}
                                order={order}
                                expanded={expandedOrderId === order.id}
                                onToggle={() => handleToggle(order.id)}
                            />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ProcessingOrder;