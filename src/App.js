import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.js'
import Cart from './pages/Cart.js'
import Navbar from './components/Navbar.js';
import SearchBar from './components/SearchBar.js';
import CategoryFilter from './components/CategoryFilter.js';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/cart' element={<Cart />}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
