import React from "react";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Amazon from "./pages/Amazon";
import Blinkit from "./pages/Blinkit";
import Urban from "./pages/Urban";


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/amazon" element={<Amazon />} />
          <Route path="/blinkit" element={<Blinkit />} />
          <Route path="/urban" element={<Urban />} />
          
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;