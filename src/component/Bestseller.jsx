 import { useState } from 'react'
 import {assets} from '../assets/assets'
import ProductCard from './product.card'
import { useAppContext } from '../context/Appcontext'
 export default function Bestselleer(){
       const {product}=useAppContext()
   
    return(
          <div className='mt-16'>
               <p className='text-2xl md:text-3xl font-medium'> Best Sellers</p>
               <div className='sellerproducts flex items-center '>
                {
                  product.filter((product)=>product.inStock).slice(0,4).map((product,index)=>(
                     <ProductCard key={index} product={product}/>
                 
                  ))}
                 
                
               </div>
          </div>
    )
    
};