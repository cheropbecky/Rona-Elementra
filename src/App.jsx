import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from 'aos'; 
import 'aos/dist/aos.css'; 

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,    
      once: false,        
      mirror: true,      
      easing: 'ease-out-cubic', 
      offset: 100,        
    });
    
    AOS.refresh();
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-[#FAF7FF] font-sans overflow-x-hidden">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;