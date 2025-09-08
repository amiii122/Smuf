import { useEffect, useState } from "react"
import { useAppContext } from "../context/Appcontext"

export default function AdminLoginForm(){
    const [email,setEmail]=useState("")
    const [password,setpassword]=useState("")
    const {isAdmin,setisAdmin,navigate}=useAppContext()
 async function handlesubmit(e){
    e.preventDefault()
    setisAdmin(true)
    navigate('/admin')

  }
  useEffect(()=>{
    if(isAdmin){
        navigate('/admin')
    }
  },[isAdmin])
    return<>
      <div className="absolute w-full h-full bg-gray-200 flex items-center justify-center">
             <form onSubmit={handlesubmit} className="w-[26vw] h-[64vh] bg-gray-100 shadow-md shadow-gray-600 rounded-lg flex items-center justify-center flex-col gap-12  px-9 bg-gray-300">
                    <h1  className="text-2xl font-medium font-bold"><span  className="text-blue-500 hover:text-blue-600 font-bold ">Admin</span> Login</h1>
                    <input 
                    onChange={(e)=>setEmail(e.target.value)} 
                    required
                    className="border border-gray-200 rounded w-full p-2 mt-1 outline-none bg-white" placeholder="Enter Email" type="email" name="Eamil" id="emil" />
                    <input
                     required
                    onChange={(e)=>setpassword(e.target.value)} 
                     className="border border-gray-200 rounded w-full p-2 mt-1 outline-none bg-white" placeholder="Enter password" type="password" name="password" id="password" />
                    <button  className="px-6 py-2 active:scale-95 transition bg-blue-500 rounded text-white shadow-lg shadow-blue-500/30 text-sm font-medium">Login</button>
             </form>
             
      </div>
    </>
}