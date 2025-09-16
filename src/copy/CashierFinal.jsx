export default function CashierFinal() {
  return (
    <div className="flex h-screen bg-[#d5ebeb]">
      {/* Sidebar */}
      <aside className="hidden sm:flex w-24 md:w-64 bg-gradient-to-b from-teal-400 to-teal-700 text-white flex-col justify-between">
        <div>
          {/* Logo */}
          <div className="flex items-center justify-center py-4">
            <img src="/logo.png" alt="Nutri-Soup" className="w-12 md:w-24" />
          </div>
          {/* Menu */}
          <nav className="flex flex-col gap-4 mt-6 px-2">
            <button className="flex items-center gap-3 p-2 rounded-md hover:bg-teal-600">
              🍲 <span className="hidden md:inline">Foods</span>
            </button>
            <button className="flex items-center gap-3 p-2 rounded-md hover:bg-teal-600">
              🥤 <span className="hidden md:inline">Drinks</span>
            </button>
            <button className="flex items-center gap-3 p-2 rounded-md hover:bg-teal-600">
              🍪 <span className="hidden md:inline">Snacks</span>
            </button>
            <button className="flex items-center gap-3 p-2 rounded-md hover:bg-teal-600">
              ☕ <span className="hidden md:inline">Coffee</span>
            </button>
            <button className="flex items-center gap-3 p-2 rounded-md hover:bg-teal-600">
              📦 <span className="hidden md:inline">Package</span>
            </button>
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="p-4 space-y-2">
          <button className="w-full p-2 bg-teal-500 rounded-lg text-sm">
            Customer Messages
          </button>
          <button className="w-full text-xs text-gray-200">⚙ Settings</button>
          <p className="text-[10px] text-gray-300">System Version V.00010.b</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col flex-1 p-4 gap-4">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-semibold text-gray-800">Cashier</h1>
            <button className="bg-white border px-3 py-1 rounded-lg text-sm shadow">
              ➕ Add Discount
            </button>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Search Menu"
              className="px-3 py-1 border rounded-full shadow text-sm"
            />
            <button className="bg-green-700 text-white px-4 py-1 rounded-md shadow">
              Add-ons
            </button>
          </div>
        </div>


        {/* Content Area */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl shadow-inner">
            <div className="flex items-center gap-4">
            <h1 className="text-2xl font-semibold text-gray-800">Cashier</h1>
            <button className="bg-white border px-3 py-1 rounded-lg text-sm shadow">
              ➕ Add Discount
            </button>
          </div>
             {/* Action Buttons */}
            <div className="grid grid-cols-6 md:grid-cols-3 gap-2">
              <button className="bg-white p-2 rounded-lg shadow text-sm">🔍 Search Order</button>
              <button className="bg-white p-2 rounded-lg shadow text-sm">⌛ Processing Orders</button>
              <button className="bg-white p-2 rounded-lg shadow text-sm">🪑 Set Table</button>
              <button className="bg-white p-2 rounded-lg shadow text-sm">🆕 New Orders</button>
              <button className="bg-white p-2 rounded-lg shadow text-sm">📦 Place Order</button>
              <button className="bg-white p-2 rounded-lg shadow text-sm">📜 History</button>
            </div>

          </div>
          <div className="rounded-xl shadow-inner">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Search Menu"
                className="px-3 py-1 border rounded-full shadow text-sm"
              />
              <button className="bg-green-700 text-white px-4 py-1 rounded-md shadow">
                Add-ons
              </button>
            </div>

          </div>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-2 gap-4 flex-1">
          <div className="bg-gray-100 rounded-xl shadow-inner"></div>
          <div className="bg-white rounded-xl shadow-inner"></div>
        </div>
      </div>
    </div>
  );
}
