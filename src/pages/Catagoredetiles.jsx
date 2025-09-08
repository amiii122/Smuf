import { useParams } from "react-router-dom"
import { useAppContext } from "../context/Appcontext"
import { useEffect } from "react"
import {categories} from "../assets/assets"
import ProductCard from "../component/product.card"



export default function Catagory(){

const {product}=useAppContext()
const{catagorie}=useParams()

const searchitem=categories.find((item)=>item.path.toLowerCase()===catagorie)
 
const filteritem=product.filter((product)=>product.category.toLowerCase()===catagorie)

  
    return <>
   <div className="mt-16">
    {searchitem && (
        <div className="flex -flex-col items-end w-max"> 
        <p className="text-2xl font-medium ">{searchitem.text.toUpperCase()}</p>
         <div className="w-16 h-0.5 bg-black-200 rounded-full"></div>
        </div>

    )}
    
      {  filteritem.length>0 ? (
        <div className="flex  flex-wrap gap-16 mt-12">
            {filteritem.map((product)=>(
                <ProductCard key={product._id} product={product}/>
            ))}
        </div>
       ):(
        <div className="flex items-center justify-center h-[60vh]">

              <p className="text-2xl font-medium text-black-200">No product found in this catagory</p>
        </div>
       )

      }
    

   </div>
    
       
    </>
}