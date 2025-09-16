import React from 'react';

const Base = () => {
    return (
        <div className="w-full grid grid-cols-2 bg-gray-100 font-sans antialiased">
            {/* Sidebar Container */}
            <div className="absolute bg-white shadow-md h-full w-[235px]">
                {/* Sidebar Logo */}
                <div className="flex items-center justify-center">
                    <img
                        src="assets/nutri-logo.png"
                        alt="Nutri Logo"
                        className="w-[200px] h-auto mt-6 mb-4"
                    />
                </div>
                {/* Sidebar Navigation */}
                <div className="absolute overflow-y-auto bg-gradient-to-b from-teal-900 to-cyan-400 shadow-md scroll-smooth h-[450px] w-[130px] left-[-10px] rounded-[10px] top-[116px] flex flex-col items-center justify-center">
                    {/* Nav Category */}
                    <div className="my-4 flex flex-col items-center">
                        <img
                            src="assets/images/sidebar/foods.png"
                            alt="Foods"
                        />
                        <span className="text-white font-normal">Foods</span>
                    </div>
                    {/* Nav Category */}
                    <div className="my-4 flex flex-col items-center">
                        <img
                            src="assets/images/sidebar/drinks.png"
                            alt="Foods"
                        />
                        <span className="text-white font-normal">Drinks</span>
                    </div>
                    {/* Nav Category */}
                    <div className="my-4 flex flex-col items-center">
                        <img
                            src="assets/images/sidebar/snacks.png"
                            alt="Foods"
                        />
                        <span className="text-white font-normal">Snacks</span>
                    </div>
                    {/* Nav Category */}
                    <div className="my-4 flex flex-col items-center">
                        <img
                            src="assets/images/sidebar/coffee.png"
                            alt="Foods"
                        />
                        <span className="text-white font-normal">Coffee</span>
                    </div>
                    {/* Nav Category */}
                    <div className="my-4 flex flex-col items-center">
                        <img
                            src="assets/images/sidebar/package.png"
                            alt="Foods"
                        />
                        <span className="text-white font-normal">Packages</span>
                    </div>
                    {/* Nav Category */}
                    <div className="my-4 flex flex-col items-center">
                        <img
                            src="assets/images/sidebar/package.png"
                            alt="Foods"
                        />
                        <span className="text-white font-normal">Packages</span>
                    </div>
                    {/* Nav Category */}
                    <div className="my-4 flex flex-col items-center">
                        <img
                            src="assets/images/sidebar/package.png"
                            alt="Foods"
                        />
                        <span className="text-white font-normal">Packages</span>
                    </div>
                </div>
   <div
          id="_2204_407__Rectangle_487"
          className="absolute bg-[linear-gradient(0.9811804117272516deg,rgba(2,98,98,1.00)_0.0%,rgba(4,200,200,1.00)_100.0%)] shadow-[0.0px_4.0px_4.0px_0.0px_rgba(0,0,0,0.25)] h-[56.00px] w-[260.00px] left-[-25.00px] rounded-[10px] top-[870.00px]"
        ></div>

         {/* Bottom Sidebar Controls */}
        <div className="pb-4">
          <div className="flex items-center p-3 text-white bg-teal-500 hover:bg-teal-600 cursor-pointer transition-colors duration-200 mt-4 rounded-lg mx-2"> {/* Added rounded-lg, mx-2 */}
            <span className="mr-3 text-xl">💬</span> {/* Placeholder for chat icon */}
            <span>Customer Messages</span>
          </div>
          <div className="flex items-center p-3 text-gray-700 hover:bg-gray-200 cursor-pointer transition-colors duration-200 mt-2 rounded-lg mx-2"> {/* Added rounded-lg, mx-2 */}
            <span className="mr-3 text-xl">⚙️</span> {/* Placeholder for settings icon */}
            <span>Settings</span>
          </div>
          <div className="text-xs text-gray-500 text-center mt-4">
            System Version: V. 00012.b
          </div>
        </div>



            </div>
        </div>
    );
};

export default Base;
