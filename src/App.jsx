import { useState } from 'react'
import Navbar from './component/Navbar'
import Mainbainer from './component/Mainbainer'
import { Route, Router, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import {Toaster} from 'react-hot-toast'
import Footer from './component/footer'
import Productdetil from './pages/Productdetils'
import { useAppContext } from './context/Appcontext'
import LoginForm from './component/loginForm'
import Catagory from './pages/Catagoredetiles'
import Aboutus from './pages/Aboutus'
import Product_in_detils from './pages/Product_in_detils'
import Card from './pages/Card'
import ContactUs from './pages/contact'
import AdminDasheBoard from './pages/Admindasheboard'
import AdminLoginForm from './component/Adminlogin'
import AddtoProduct from './pages/Addproduct'
import ProductList from './pages/Product_list'
import Order from './pages/Order'



function App() {

  const {Showuserlogin,isAdmin}=useAppContext()

   const isadminpath=useLocation().pathname.includes("admin")
  return (
    <div className='text-default min-h-screen text-gray-700 bg-white'>
{isadminpath ? null:<Navbar/>}
{Showuserlogin ? <LoginForm/>:null}

<Toaster/>


<div className={`${isadminpath?" " : "px-6 md:px-16 lg:px-24 xl-px32"}`}>
  <Routes>

    <Route path='/' element={<Home/>}/>
    <Route path='/About' element={<Aboutus/>} />
    <Route path='/products' element={<Productdetil/>}/>
    <Route path='/card' element={<Card/>}/>
    <Route path='/contactus' element={<ContactUs/>}/>
    <Route path='/products/:catagorie' element={<Catagory/>}/>
    <Route path='/products/:catagorie/:id' element={<Product_in_detils/>}/>
    <Route path='/admin' element={isAdmin?<AdminDasheBoard/>:<AdminLoginForm/> }>
           <Route index    element={isAdmin? <AddtoProduct/>:null} />
          <Route path='/admin/product-list'    element={<ProductList/>} />
          <Route path='/admin/order'    element={<Order/>} />
    </Route>
   

  </Routes>
</div>
{isadminpath ? "":<Footer/>}
 
</div>
  )
}

export default App
