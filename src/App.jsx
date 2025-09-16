import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
//import Base from "./pages/Base.jsx";
//import Cashier2 from "./pages/Cashier2.jsx";
//import Cashier3 from "./pages/Cashier3.jsx";
//import Dashboard from "./pages/CashierFinal.jsx";
//import CashierFinal from "./pages/CashierFinal.jsx";
//import OrderHistory from "./pages/OrderHistory.jsx";
//import ProcessingOrder from "./pages/ProcessingOrder.jsx";
//import PlaceOrder from "./pages/PlaceOrder.jsx";
//import ProductMenu from "./pages/ProductMenu.jsx";
//import TableSet from "./pages/TableSet.jsx";
import CashierMain from "./pages/CashierMain.jsx";
import CashierPO from "./pages/CashierPO.jsx";
import CashierPRO from "./pages/CashierPRO.jsx";
import CashierOH from "./pages/CashierOH.jsx";
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CashierMain/>} />
         <Route path="/placeorder" element={<CashierPO/>} />
         <Route path="/processingorder" element={<CashierPRO/>} />
          <Route path="/orderhistory" element={<CashierOH/>} />
      </Routes>
    </Router>
  );
};

export default App;
