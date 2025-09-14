import { useState } from "react"
import { assets } from "../assets/assets"
export default function NewCard({product}){
    const [count,setcount]=useState(0)
  return(
  <div className="rounded-lg w-[18vw] h-[53vh] bg-gray-200 flex  flex-col justify-between   overflow-hideen shadow-md  ">
       <div className="relative w-full h-[50%]  p-7 px-10  ">
        <div className="relative rounded-lg w-full h-full bg-white  flex items-center justify-center">
          <div className="w-[12vw]  ">
                 <img className="text-shadow-2xs h-full w-full pb-6 scale-115 hover:scale-125 p-1 transition" src={product.image[0]} alt={product.name} />
          </div>
             
        </div>
       </div>
       <div className="w-full h-[25%]  text-black px-5 flex  flex-col items-center justify-center text-center ">
          <p className=" capitalize font-bold">{product.name}</p>
          <p className="text-[12px] ">{product.shortdesc}</p>
          <p className="text-[19px] font-bold  text-red-600">Rs {product.price}</p>

           <div className="flex items-center gap-0.5">
                    {Array(5).fill('').map((_, i) => (
                       <img key={i} className="md:w-3.5 w3" src={i<4?assets.star_icon :assets.star_dull_icon} alt="" />
                    ))}
                    <p>(4)</p>
                </div>
       </div>
       <div className=" rounded-b flex w-full h-[10%] items-center justify-center bg-red-500 text-white text-[15px] ">

       {
       count > 0 ? ( <div className="w-full  flex items-center justify-center gap-4 slect-none ">
             <button onClick={()=>setcount(count-1)} className="cursor-pointer ext-[12px] border-none  ">-</button>
            <p>{count}</p>
           <button  onClick={()=>setcount(count+1)} className="cursor-pointer text-[17px]">+</button>
        </div>) :(
             <button onClick={()=>setcount(count+1)} className="cursor-pointer w-full  bg-red-500">Add to Card</button>
              )}
        
        
       </div>
  </div>
)
}