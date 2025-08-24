import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import RideHistory from "./pages/RideHistory.jsx";
import Contracts from "./pages/Contracts.jsx";

function App() {
  return (
    <BrowserRouter>
      <nav style={{display:'flex', gap: 12, padding: 12}}>
        <Link to="/">History</Link>
        <Link to="/contracts">Contracts</Link>
      </nav>
      <Routes>
        <Route path="/" element={<RideHistory/>} />
        <Route path="/contracts" element={<Contracts/>} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(<App/>);
