import React, { useState, useRef, useMemo } from 'react';
import { FiArrowLeft, FiPlus, FiCheck } from 'react-icons/fi';
import { MdTableRestaurant, MdSoupKitchen } from 'react-icons/md';

// Generate initial tables based on the image
const initialTables = Array.from({ length: 55 }, (_, i) => {
    const id = i + 1;
    let status = 'available';

    // Set statuses based on the provided image
    if ([2, 32, 43].includes(id)) {
        status = 'reserved';
    } else if ([3, 52].includes(id)) {
        status = 'occupied';
    } else if (id === 39) {
        status = 'takeaway';
    }

    return { id, name: `Table ${id}`, status };
});

const statusMap = {
    available: {
        bg: 'bg-white',
        text: 'text-gray-800',
        icon: 'text-green-500',
        border: 'border-green-500',
    },
    occupied: { // Red in the image
        bg: 'bg-red-500',
        text: 'text-white',
        icon: 'text-white',
        border: 'border-red-500',
    },
    reserved: { // Orange in the image
        bg: 'bg-orange-400',
        text: 'text-white',
        icon: 'text-white',
        border: 'border-orange-400',
    },
    takeaway: { // Dark Green in the image
        bg: 'bg-green-600',
        text: 'text-white',
        icon: 'text-white',
        border: 'border-green-600',
    },
};

const Table = ({ table, onClick }) => {
    const { bg, text, icon, border } = statusMap[table.status] || statusMap.available;
    return (
        <button
            onClick={onClick}
            className={`flex items-center justify-start p-2 rounded-lg border-2 shadow-sm transition-transform transform hover:scale-105 ${bg} ${border}`}
        >
            <MdTableRestaurant className={`h-8 w-8 mr-3 ${icon}`} />
            <span className={`font-semibold ${text}`}>{table.name}</span>
        </button>
    );
};

const TableSet = () => {
    const [tables, setTables] = useState(initialTables);
    const [filter, setFilter] = useState('all');
    const [popover, setPopover] = useState({ visible: false, table: null, position: { top: 0, left: 0 } });
    const gridRef = useRef(null);

    const handleTableClick = (table, event) => {
        if (table.status !== 'available') {
            console.log(`Table ${table.name} is already ${table.status}.`);
            return;
        }
        const rect = event.currentTarget.getBoundingClientRect();
        const gridRect = gridRef.current.getBoundingClientRect();
        setPopover({
            visible: true,
            table: table,
            position: {
                top: rect.top - gridRect.top + rect.height / 2,
                left: rect.left - gridRect.left + rect.width / 2,
            },
        });
    };

    const handleSetTableStatus = (status) => {
        setTables(
            tables.map((t) => (t.id === popover.table.id ? { ...t, status } : t))
        );
        setPopover({ visible: false, table: null, position: { top: 0, left: 0 } });
    };

    const filteredTables = useMemo(() => {
        if (filter === 'all') return tables;
        if (filter === 'dine-in') return tables.filter(t => t.status === 'occupied');
        if (filter === 'reservations') return tables.filter(t => t.status === 'reserved');
        if (filter === 'takeaway') return tables.filter(t => t.status === 'takeaway');
        return tables;
    }, [filter, tables]);

    const FilterButton = ({ label, value }) => (
        <button
            onClick={() => setFilter(value)}
            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                filter === value
                    ? 'bg-white text-gray-800 shadow-md'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="bg-gray-50 h-screen w-full flex flex-col font-sans">
            {/* Header */}
            <header className="flex items-center justify-between p-4 bg-white shadow-sm z-20">
                <div className="flex items-center">
                    <button className="p-2 rounded-full hover:bg-gray-100">
                        <FiArrowLeft className="h-6 w-6 text-gray-600" />
                    </button>
                    <div className="flex items-center ml-4">
                         <MdSoupKitchen className="h-10 w-10 text-red-600 mr-2" />
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">Nutri-Soup</h1>
                            <p className="text-sm text-gray-500">Best soup in the country</p>
                        </div>
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-600 absolute left-1/2 -translate-x-1/2">ALL</h2>
                <div className="flex items-center space-x-2">
                    <FilterButton label="Dine-in" value="dine-in" />
                    <FilterButton label="Reservations" value="reservations" />
                    <FilterButton label="Takeaway" value="takeaway" />
                    <FilterButton label="All" value="all" />
                    <button className="flex items-center bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 shadow-sm">
                        <FiPlus className="mr-2" /> Add Table
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex flex-1 overflow-hidden">
                {/* Left "Available" Bar */}
                <aside className="flex flex-col items-center w-16 py-6 bg-gray-50">
                    <div className="relative flex justify-center flex-1">
                        <div className="absolute top-0 h-full w-0.5 bg-green-500"></div>
                        <span className="transform -rotate-90 whitespace-nowrap text-sm font-semibold text-gray-600 tracking-wider" style={{ transformOrigin: 'center' }}>
                            Available
                        </span>
                    </div>
                </aside>

                <main className="flex-grow p-6 overflow-y-auto relative" ref={gridRef}>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                        {filteredTables.sort((a,b) => a.id - b.id).map((table) => (
                            <Table key={table.id} table={table} onClick={(e) => handleTableClick(table, e)} />
                        ))}
                    </div>

                    {/* Popover */}
                    {popover.visible && (
                        <>
                            <div className="fixed inset-0 bg-black bg-opacity-10" onClick={() => setPopover({ ...popover, visible: false })}></div>
                            <div
                                className="absolute z-10 w-48 bg-white rounded-lg shadow-xl transform -translate-x-1/2 -translate-y-1/2"
                                style={{ top: popover.position.top, left: popover.position.left }}
                            >
                                <div className="p-3 border-b">
                                    <h3 className="font-semibold text-gray-800">Set {popover.table.name} for?</h3>
                                </div>
                                <ul className="text-left text-gray-700">
                                    <li onClick={() => handleSetTableStatus('occupied')} className="p-3 hover:bg-gray-100 cursor-pointer">Dine-In</li>
                                    <li onClick={() => handleSetTableStatus('takeaway')} className="p-3 hover:bg-gray-100 cursor-pointer">Take-Out</li>
                                    <li onClick={() => handleSetTableStatus('reserved')} className="p-3 hover:bg-gray-100 cursor-pointer rounded-b-lg">Reservation</li>
                                </ul>
                            </div>
                        </>
                    )}
                </main>
            </div>

            {/* Footer */}
            <footer className="flex justify-end p-4 bg-white border-t">
                <button className="flex items-center bg-green-600 text-white px-6 py-2 rounded-md font-bold hover:bg-green-700 shadow-md">
                    <FiCheck className="mr-2 h-5 w-5" />
                    Done
                </button>
            </footer>
        </div>
    );
};

export default TableSet;
