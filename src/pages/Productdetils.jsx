import { useEffect, useState } from "react"
import { AppContext, useAppContext } from "../context/Appcontext"
import ProductCard from "../component/product.card"
import NewCard from "../component/Newcard"

export default function Productdetil(){
    const {product,searchqure}=useAppContext()
    const [filterdata,setfilterdata]=useState([])

    useEffect(()=>{
        if (searchqure.length > 0) {
            setfilterdata(product.filter(product=> product.name.toLowerCase().includes(searchqure.toLowerCase())))
        }else(
            setfilterdata(product)

        )
       
    },[product,searchqure])

    
    return(
     <div className="mt-16 flex flex-col">
        <div className="flex flex-col items-end w-max">
            <p className="text-2xl font-medium uppercase">All Products</p>
            <div className="w-16 h-0.5 bg-primary rounded-full"></div>
        </div>

        <div className="flex items-center justify-center gap-16 flex-wrap mt-12 ">
            {
                filterdata.filter((product)=>product.inStock).map((product,index)=>(
                    <ProductCard key={index} product={product}/>
                    // <NewCard key={index} product={product} />
                    
                ))
               
            }
            
       </div>
     </div>
    )
}