import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';

import Home from './pages/Home/page';
import Login from './pages/Login/page';
import Signup from './pages/Signup/page';
import Dashboard from './pages/Dashboard/page';
import Products from './pages/Products/page';
import Cart from './pages/Cart/page';
import Contact from './pages/Contact/page';
import FAQ from './pages/FAQ/page';
import Pens from './pages/Pens/page';
import Pencils from './pages/Pencils/page';
import Notebooks from './pages/Notebooks/page';
import Bags from './pages/Bags/page';
import Markers from './pages/Markers/page';

function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/pens" element={<Pens />} />
        <Route path="/pencils" element={<Pencils />} />
        <Route path="/notebooks" element={<Notebooks />} />
        <Route path="/bags" element={<Bags />} />
        <Route path="/markers" element={<Markers />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
