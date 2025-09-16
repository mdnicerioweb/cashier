import React, { useState, useRef, useMemo } from 'react';
import { FiArrowLeft, FiPlus, FiCheck } from 'react-icons/fi';
import { MdTableRestaurant } from 'react-icons/md';

const allIds = Array.from({ length: 28 }, (_, i) => i + 1);
const shuffledIds = allIds.sort(() => 0.5 - Math.random());

// Pick 3 random, non-overlapping tables for dine-in (occupied)
const dineInIds = new Set(shuffledIds.slice(0, 3));

const initialTables = Array.from({ length: 28 }, (_, i) => {
    const id = i + 1;
    let status = 'available';
    const icon = '/assets/greentable.png';
    if (dineInIds.has(id)) {
        status = 'occupied'; // 'occupied' corresponds to dine-in
    }
    // The rest of the logic for other statuses can be added here if needed
    // For example, to set some tables as reserved or takeaway initially.
    // else if (some_other_condition) { status = 'reserved'; }

    return { id, name: `Table ${id}`, status };
});

const statusMap = {
    available: {
        bg: 'bg-white',
        text: 'text-gray-700',
        icon: 'text-gray-400',
        border: 'border-gray-300',
    },
    occupied: {
        bg: 'bg-red-500',
        text: 'text-white',
        icon: 'text-white',
        border: 'border-red-500',
    },
    reserved: {
        bg: 'bg-orange-400',
        text: 'text-white',
        icon: 'text-white',
        border: 'border-orange-400',
    },
    takeaway: {
        bg: 'bg-green-500',
        text: 'text-white',
        icon: 'text-white',
        border: 'border-green-500',
    },
};

const Table = ({ table, onClick }) => {
    const { bg, text, icon, border } = statusMap[table.status];
    return (
        <button
            onClick={onClick}
            className={`flex items-center justify-start p-2 rounded-lg border-2 shadow-sm transition-transform transform hover:scale-105 ${bg} ${border}`}
        >
            <MdTableRestaurant className={`h-6 w-6 mr-3 ${icon}`} />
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
                // Logic to view/edit existing order could go here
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
        // 'takeaway' doesn't have a specific table status in this design, so we show all.
        return tables;
    }, [filter, tables]);

    const FilterButton = ({ label, value }) => (
        <button
            onClick={() => setFilter(value)}
            className={`px-4 py-1.5 rounded-md text-sm font-semibold transition-colors ${
                filter === value
                    ? 'bg-white text-gray-800 shadow-md'
                    : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="bg-gray-100 h-screen w-full flex flex-col font-sans">
            {/* Header */}
            <header className="flex items-center justify-between p-4 bg-white border-b">
                <div className="flex items-center">
                    <button className="p-2 rounded-full hover:bg-gray-200">
                        <FiArrowLeft className="h-6 w-6 text-gray-600" />
                    </button>
                    <div className="ml-4">
                        <h1 className="text-xl font-bold text-gray-800">Nutri-Soup</h1>
                        <p className="text-sm text-gray-500">Best soup in the country</p>
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-700">ALL</h2>
                <div className="flex items-center space-x-2">
                    <FilterButton label="Dine-in" value="dine-in" />
                    <FilterButton label="Reservations" value="reservations" />
                    <FilterButton label="Takeaway" value="takeaway" />
                    <FilterButton label="All" value="all" />
                    <button className="flex items-center bg-white border border-gray-300 text-gray-700 px-4 py-1.5 rounded-md hover:bg-gray-50">
                        <FiPlus className="mr-2" /> Add Table
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow p-6 overflow-y-auto relative" ref={gridRef}>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {filteredTables.sort((a,b) => a.id - b.id).map((table) => (
                        <Table key={table.id} table={table} onClick={(e) => handleTableClick(table, e)} />
                    ))}
                </div>

                {/* Popover */}
                {popover.visible && (
                    <>
                        <div className="fixed inset-0" onClick={() => setPopover({ ...popover, visible: false })}></div>
                        <div
                            className="absolute z-10 w-48 bg-teal-700 rounded-lg shadow-xl text-white transform -translate-x-1/2 -translate-y-1/2"
                            style={{ top: popover.position.top, left: popover.position.left }}
                        >
                            <div className="p-3 border-b border-teal-600">
                                <h3 className="font-semibold">Set {popover.table.name} for?</h3>
                            </div>
                            <ul className="text-left">
                                <li
                                    onClick={() => handleSetTableStatus('occupied')}
                                    className="p-3 hover:bg-teal-600 cursor-pointer"
                                >
                                    Dine - In
                                </li>
                                <li className="p-3 bg-white text-teal-700 font-semibold cursor-pointer">
                                    Take-Out
                                </li>
                                <li
                                    onClick={() => handleSetTableStatus('reserved')}
                                    className="p-3 hover:bg-teal-600 cursor-pointer rounded-b-lg"
                                >
                                    Reservation
                                </li>
                            </ul>
                        </div>
                    </>
                )}
            </main>

            {/* Footer */}
            <footer className="flex justify-end p-4 bg-white border-t">
                <button className="flex items-center bg-green-600 text-white px-6 py-2 rounded-md font-bold hover:bg-green-700">
                    <FiCheck className="mr-2 h-5 w-5" />
                    Done
                </button>
            </footer>
        </div>
    );
};

export default TableSet;