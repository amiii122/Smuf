import { useEffect, useState } from "react";
import {useAppContext} from '../context/Appcontext'
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../component/product.card";

const Product_in_detils = () => {
const {product,Addtocard,navigate}=useAppContext()
const {id}=useParams()
const [thumbnail, setThumbnail] =useState(null);
const [relatedproduct,setrelatedprodect]=useState([])
const slectproduct=product.find((item)=>item._id===id)

 console.log(slectproduct)


useEffect(()=>{
 if(product.length > 0){
    let productcopy=product.slice();
    productcopy=productcopy.filter((item)=>item.category===slectproduct.category)
    setrelatedprodect(productcopy.slice(0,5))
 }


},[product])
useEffect(()=>{
   setThumbnail(slectproduct?.image[0] ? slectproduct.image[0]:null)
},[slectproduct])
    

    return product && (
        <div className="mt-12">
            <p>
                <Link to={'/'}>Home</Link> /
                <Link to={'/products'}> All Products</Link> /
                <span> {slectproduct.category}</span> /
                <span className="text-[#7ed957] hover:text-[#8fb223]"> {slectproduct.name}</span>
            </p>

            <div className="flex flex-col md:flex-row gap-16 mt-4">
                <div className="flex gap-3">
                    <div className="flex flex-col gap-3">
                        {slectproduct.image.map((image, index) => (
                            <div key={index} onClick={() => setThumbnail(image)} className="border max-w-24 border-gray-500/30 rounded overflow-hidden cursor-pointer" >
                                <img src={image} alt={`Thumbnail ${index + 1}`} />
                            </div>
                        ))}
                    </div>

                    <div className="border border-gray-500/30 max-w-100 rounded overflow-hidden">
                        <img src={thumbnail} alt="Selected product" className="w-full h-full object-cover" />
                    </div>
                </div>

                <div className="text-sm w-full md:w-1/2">
                    <h1 className="text-3xl font-medium capitalize">{slectproduct.name}</h1>

                    <div className="flex items-center gap-0.5 mt-1">
                        {Array(5).fill('').map((_, i) => (
                           <img src={i<4 ?assets.star_icon:assets.star_dull_icon} alt=" rating" />
                        ))}
                        <p className="text-base ml-2">(4)</p>
                    </div>

                    <div className="mt-6">
                        <p className="text-gray-500/70 line-through">MRP: ${slectproduct.price}</p>
                        <p className="text-2xl font-medium">MRP: Rs {slectproduct.offerPrice}</p>
                        <span className="text-gray-500/70">(inclusive of all taxes)</span>
                    </div>

                    <p className="text-base font-medium mt-6">About Product</p>
                    <ul className="list-disc ml-4 text-gray-500/70">
                        {slectproduct.description.map((desc, index) => (
                            <li key={index}>{desc}</li>
                        ))}
                    </ul>

                    <div className="flex items-center mt-10 gap-4 text-base">
                        <button onClick={()=>{Addtocard(slectproduct._id)}} className="w-full py-3.5 cursor-pointer font-medium bg-gray-100 text-gray-800/80 hover:bg-gray-200 transition" >
                            Add to Cart
                        </button>
                        <button onClick={()=>
                            {Addtocard(slectproduct._id);
                                   navigate('/card')
                            }} className="w-full py-3.5 cursor-pointer font-medium bg-blue-500 hover:bg-blue-600 shadow-xl shadow-blue-500/30 text-white  transition" >
                            Buy now
                        </button>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-center mt-20">
                 <div className="flex flex-col items-center w-max">
                    <p className="text-3xl font-medium ">Related to the product</p>
                    <div className="w-40 h-0.5 bg-green-200 rounded-full mt-2"></div>
                 </div>
                 <div className="flex  items-center gap-12  mt-12 w-full">
                    {relatedproduct.filter((item)=>item.inStock).map((product,index)=>(
                     <ProductCard key={index} product={product} />
                    ))}
                 </div>
                 <button onClick={()=>{navigate('/products') ; scrollTo(0,0)}} className="mx-auto curser-pointer px-12 my-16 py-2.5 border rounded text-black  hover:bg-[#8fb223] hover:text-white transition">See more..</button>
  
            </div>
        </div>
          
    );
};

export default Product_in_detils;