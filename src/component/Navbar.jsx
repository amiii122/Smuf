import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAppContext } from '../context/Appcontext'
import{assets} from  '../assets/assets'
 
export default function Navbar(){

    const [open, setOpen] =useState(false)  
    const{user,setuser,setShowuserlogin ,navigate,getcardcount,gettotalcost,searchqure,setsearchqure}=useAppContext()
   
    useEffect(()=>{

         if(searchqure.length >0){
            navigate('/products')
         }
    },[searchqure])


    const logout= async ()=>{
        setuser(null)
        navigate('/')
    }


    return<>

     
          <nav className="flex items-center justify-between px-6 md:px-16  lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">

            <a href="/">
            <div className='w-[70px] h-[60px]  relative'>
                        <img className='w-full h-full absolute cover ' src={assets.logo} alt="logo" />
            </div>
            
               
            </a>

            {/* Desktop Menu */}
            <div className="hidden sm:flex items-center gap-8 font-normal text-[2vw] lg:text-[1.3vw] xl:text-[1vw] cursor-pointer">
               <NavLink  to='/'>Home</NavLink>
                <NavLink to='/About'>About us</NavLink>
                <NavLink to='/products'>All Products</NavLink>
                 <NavLink to='/contactus'>Contact us</NavLink>
               
    
                           
                <div className="hidden lg:flex items-center text-sm gap-1 border border-gray-300 px-1 xl:px-3 rounded-full">
                    <input onChange={(e)=>setsearchqure(e.target.value)} className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" type="text" placeholder="Search products" />
                   
                    <img className='cursor-pointer' src={assets.search_icon} alt="search icon" />
                </div>

                <div onClick={()=>{
                    navigate('/card')
                }} className="relative cursor-pointer">
                    <img src={assets.nav_cart_icon} alt="card" />
                    
                  
                    <button className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full">{getcardcount()}</button>
                </div>
                {
                    !user? (<button  onClick={()=>{
                        setOpen(false)
                        setShowuserlogin(true)
                    }}  type="button" className="px-6 cursor-pointer py-2 active:scale-95 transition bg-blue-500 rounded text-white shadow-lg shadow-blue-500/30 text-sm font-medium">
                    Login
                </button>):(<button onClick={logout} type="button" className="px-6 py-2 cursor-pointer active:scale-95 transition bg-blue-500 rounded text-white shadow-lg shadow-blue-500/30 text-sm font-medium">
                    Logout
                </button>)
                }
                
            </div>
             <div className="sm:hidden flex items-center justify-center gap-12">
                <div onClick={()=>{
                    navigate('/card')
                }} className="relative cursor-pointer">
                    <img src={assets.nav_cart_icon} alt="card" />
                    
                  
                    <button className="absolute -top-2 -right-3 text-xs text-gray-700 bg-gray-200 hover:bg-gray-300  w-[18px] h-[18px] rounded-full">{getcardcount()}</button>
                </div>
                 <button onClick={() => open ? setOpen(false) : setOpen(true)} aria-label="Menu" className="sm:hidden">


                   <img src={assets.menu_icon} alt="" />
                
            </button>
             </div>
           

            {/* Mobile Menu */}
            {
                open && (        
            <div className={`${open ? 'flex' : 'hidden'} z-9 font-bold absolute top-[66px] rounded-lg right-0 w-[42vw] bg-white shadow-lg py-4  flex flex-col justify-center items-center gap-2 px-5 text-sm sm:hidden`}>
                <NavLink to='/' onClick={()=>setOpen(false)}>Home</NavLink>
                <NavLink to='/About'  onClick={()=>setOpen(false)}>About</NavLink>
                <NavLink to='/products'  onClick={()=>setOpen(false)}>All products</NavLink>

                 <NavLink to='/contactus'  onClick={()=>setOpen(false)}>Contact</NavLink>
                <button
                onClick={()=>{
                        setOpen(false)
                        setShowuserlogin(true)
                    }} 
                 className="cursor-pointer px-6 py-2 mt-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full text-sm">
                    Login
                </button>
            </div>
             )}
           

        </nav>
    </>
}