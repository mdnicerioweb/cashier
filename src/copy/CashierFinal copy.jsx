import React from 'react';
import Base from '../pages/SideMenu';
import Cashier3 from './Cashier3';
import Product from './Product';

function CashierFinal() {
    return (
        <div className="flex lg:flex-col lg:gap-6 w-full max-w-[1200px] mx-auto md:flex-col md:gap-4">
            <div className=" bg-gray-100 p-4"><Base/></div>
            <div className=" bg-gray-100 p-4 "><Cashier3/></div>
            <div className=" bg-gray-100 p-4"><Product/></div>
        </div>
    );
}

export default CashierFinal;
