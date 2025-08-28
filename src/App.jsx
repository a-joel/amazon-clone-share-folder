import React from 'react'
    import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/navbar/Navbar'
import ProductCard from './components/productcard/ProductCard'
import { Route, Routes } from 'react-router-dom'
import SignIn from './components/signin/SignIn'
import Dashboard from './components/dashboard/Dashboard';
import ProtectedRoutes from './components/ProtectedRoutes';
import Register from './components/register/Register';
import Check from './Check';
export default function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<>
        <Navbar />
        <ProductCard />
        </>} />
        <Route path='/signin' element={ <SignIn /> } />
        <Route path='/register' element={ <Register />} />
        <Route path='/dashboard' element={ <ProtectedRoutes>
          <Dashboard /> 
        </ProtectedRoutes>} />
        <Route path='/check' element={<Check />} />
      </Routes>
    </div>
  )
}
