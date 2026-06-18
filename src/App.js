import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Spinner from './components/spinner/Spinner.js';
const Home = lazy(()=> import('./pages/Home.js'));
const Cart = lazy(()=> import('./pages/Cart.js'));


function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/cart' element={<Cart />}/>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
