import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './Components/Home';
import Contact from './Components/Contact';
import Projects from './Components/projects'; 
import Navbar from './Components/Navbar';
import About from './Components/About';
import Footer from './Components/Footer';


const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </>
  )
}


export default App
