import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
 import './index.css'
import { useAppContext } from "../context/Appcontext";

export default function  Mainbainer(){
   const {navigate}=useAppContext()
    return<>
    <div className=" binner flex flex-col xl:flex-row xl:justify-evenly w-full h-[60vh] my-12 bg-[#25572a] rounded-lg shadow-xl sm:px-[7vw] xl:px-[2vw] ">
        <div className="w-full h-[30%] xl:h-full xl:w-[50%] bg-[#25572a]  rounded-lg flex items-center xl:items-start flex-col justify-center xl:px-7  ">
              <h2 className="fresh text-[9vw] sm:text-[9vw] lg:text-[7vw] xl:text-[5vw] ">Freshness</h2>
              <p className="bainer-cont  px-5  text-gray-300 text-[17px] sm:text-[3vw] xl:text-[2.1vw] text-center xl:text-start">  you can Trust, Savings you will love!</p>
                    
                <button className="hidden xl:block mt-6 transition-all transform hover:scale-98 hover:translate-y-1 bg-yellow-500 text-white py-2 px-6 rounded-lg shadow-md hover:shadow-xl hover:bg-yellow-600 duration-300" onClick={()=>{
              navigate('/products')
           }}>shop now</button>
           
        </div>
        <div className="img w-full h-[70%] xl:h-full xl:w-[50%] 2xl:w-[45%]  overflow-hidden">
               <img className="relative w-full h-full cover  rounded" src={assets.Phonebnr} alt="#" />
        </div>
   
    </div>
    
    </>
}