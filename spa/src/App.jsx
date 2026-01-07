import React from 'react'
import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header></Header>
      <br />
      <br />

      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/About">About</Link> | 
        <Link to="/Contact">Contact</Link>
      </nav>
      
       
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
      <Footer></Footer>
       <br />
       <br />
    </>
  
  );
}

export default App;