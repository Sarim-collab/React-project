import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar1.jsx";
import Home from "./components/Home";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Pages from "./components/Pages";
import Products from "./components/Products";
import Shop from "./components/Shop";

const App = () => {
  return (
 <BrowserRouter>

      
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Pages" element={<Pages />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/Shop" element={<Shop />} />
      </Routes>

    </BrowserRouter>

)
}

export default App
