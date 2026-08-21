import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar1.jsx";
import Home from "./components/Home";

import Contact from "./components/Contact";

import Products from "./components/Products";


const App = () => {
  return (
 <BrowserRouter>

      
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/Contact" element={<Contact />} />

        <Route path="/Products" element={<Products />} />

      </Routes>

    </BrowserRouter>

)
}

export default App
