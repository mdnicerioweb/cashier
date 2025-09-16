import React from 'react';
import ProductMenu from './ProductMenu';
import SideMenu from './SideMenu';
import CashierMenu from './CashierMenu';
import ProcessingOrder from './ProcessingOrder';


const Cashier = () => {
    return (
        <div className="flex w-full h-screen">
            {/* Left 20% section */}
            <div className="w-1/5 border-r border-gray-300">
                <SideMenu />
                {/* Content for the 20% section goes here */}
            </div>

            {/* Right 80% section */}
            <div className="w-4/5 flex bg-[#e0f2e9]">
                {/* Inner left 40% section */}
                <div className="w-2/5 p-4 bg-[#e0f2e9] ">
                    <ProductMenu />

                    {/* Content for the inner 40% section goes here */}
                </div>

                {/* Inner right 60% section */}
                <div className="w-3/5 pt-4 pr-4 bg-[#e0f2e9]">
                                    <CashierMenu />
                    <ProcessingOrder />

                    {/* Content for the inner 60% section goes here */}
                </div>
            </div>
        </div>
    );
};

export default Cashier;