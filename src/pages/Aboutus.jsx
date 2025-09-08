import { useRef, useState } from "react";
import './index.css'
import MemberCard from "../component/memberCard";
import { assets,Memberdata} from "../assets/assets";



export default function Aboutus() {
    
  // console.log(Memberdata)

    return (
       <div className="main mt-10 gap-4 md:gap-[65px] ">
         <div className="first ">
              <div className="left">
                <h1 className="text-black-100  text-md sm:text-lg pb-2 bold  font-bold md:text-xl ">About US</h1>
                 <p className="text-gray-700 my-1 text-[11px] sm:text-[13px] md:text-[15px] "><span className="font-bold">Smuf Cafe</span> is a student -led startup at KUST serving mood-base food and drinks from our cart.
                 From cozy comfort to energizing flavors ,we deliver fresh ,seasonal treats and moments rifht to your doorstep.
                 </p>
             </div>
             <div className="right w-[50vw] flex items-center justify-center p-5">
               <img className="rounded  relative w-full " src={assets.team} alt=" teams" />
            </div>
         </div>
         <div className="second"> 
              <div className="left flex items-center justify-center cover">
                <img className="rounded " src={assets.mission} alt="mission " />
              </div>
             <div className="right ">
               <h1 className="text-black-100 text-sm sm:text-lg pb-2   font-bold md:text-xl  ">Our Mession</h1>
                 <p className="text-gray-700 text-sm text-[11px] sm:text-[13px] md:text-[15px]">We ship the seasons and the moments,delivering fresh, flavorful experience every time.Smuf Cafe brings the freshness of 
                  every season and the joy of every moments to customers. Each order is carefully made to deliver a consistents flavor and memorable experience
                 </p>
             
            </div>
         </div>
         <div className="Third"> 
              <div className="left">
               <h1 className="text-black-100 text-sm pb-2  font-bold sm:text-lg md:text-xl">Our Vision</h1>
                 <p className="text-gray-700 text-[11px] sm:text-[13px] md:text-[15px]">From streets to storefront, we are creating unforgettable flavors that brings people together.
                   Our mission is to grow from a humble card into a large cafe, serving food and drinks with unforgettable flavors. we aim to 
                   create tastes that bring people together time and time again.
                    </p>
             
                </div>
             <div className="right flex items-center justify-center cover">
               <img className="rounded" src={assets.vission} alt="vission" />
            </div>
         </div>
         <div className="Fourth"> 
                <div className="flex flex-col items-center   w-max ">
                    <p className="text-3xl font-medium ">Meet with our Team</p>
                    <div className="w-40 h-0.5 bg-green-200 rounded-full mt-2"></div>
                 </div>
                <div className="flex items-center gap-15 flex-wrap justify-center m-8 ">
                    {
                       Memberdata.map((item,index)=>(

                        <MemberCard key={index} data={item} />
                      
                       ))
                    }
                    {/* <MemberCard /> */}
                </div>
         </div>
       

       </div>
        
      
    );

}