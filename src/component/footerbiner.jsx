import { assets, features } from "../assets/assets";
import './index.css'
export default function FooterBiner(){

    return (
     <div className="footerbnr mt-12 relative w-full   rounded-xl h-[62vh] flex flex-col xl:flex-row item-center justify-between border border-gray-300  shadow-lg shadow-gray-500 ">
       <div className=" w-full xl:h-full  h-[60vh] flex flex-col items-center justify-center">
           <div className="xl:hidden flex flex-col items-center pt-1">
             <h1 className="text-2xl font-bold   text-[#25572a] ">Why we are the Best</h1> 
             <div className="flex flex-col items-start  pt-[12px]">
              {
                features.map((items,index)=>(

                 <div key={index} className="flex items-start justify-center gap-3 py-1 ">
                <img className="w-6 h-7 rounded" src={items.icon} alt="" />
                <div className="flex  flex-col">
                  <h1 className="text-sm font-bold capatalize">{items.title}</h1>
                  <p className="text-[8px]">{items.description}</p>
                </div>
              </div>
        
                ))
              }

             
            </div> 
        </div>
           <img className="hidden xl:block px-3 absolute   h-[95%] bg-cover " src={assets.bootombnr} alt="bootombnr" />
       </div>
       <div className=" relative  h-[40vh] xl:h-full  w-full rounded-r-xl flex items-center justify-center  ">
        <div className="hidden xl:block absolute   h-[45vh] w-[34vw]  right-6 bottom-4 flex flex-col items-center justify-center">
            <h1 className="text-2xl font-bold   text-[#25572a] ">Why we are the Best</h1>
            <div className="flex flex-col items-start  pt-[12px]">
              {
                features.map((items,index)=>(

                 <div key={index} className="flex items-center justify-center gap-3 py-2">
                <img className="w-11 h-11 rounded" src={items.icon} alt="" />
                <div className="flex  flex-col">
                  <h1 className="text-lg  font-bold capatalize">{items.title}</h1>
                  <p className="text-[10px]">{items.description}</p>
                </div>
              </div>
        
                ))
              }

             
            </div>
        </div>
        <img className="footerbnrimg absolute w-[80%] h-full sm:w-[60%]  px-3  bg-cover  xl:hidden " src={assets.bootombnr} alt="bootombnr" />
       </div>
       
     </div>

    )
}