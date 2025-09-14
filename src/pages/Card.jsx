import { useEffect, useState } from "react";
import { useAppContext } from "../context/Appcontext";
import { assets, dummyAddress } from "../assets/assets";


const Card = () => {
const {product,removecarditem,carditem,navigate,updateproduct,getcardcount,gettotalcost} =useAppContext();
   const [cardArray,setcardArray]=useState([])
   const [address,setadress]=useState()

    const [pyment,setpyment]=useState("COD")
const getCard=()=>{
    let temparay=[]
    for (const key in carditem) {
      const indivadual=product.find((item)=>item._id===key)
      indivadual.quantity=carditem[key]
      temparay.push(indivadual)
    }
    setcardArray(temparay)
}

useEffect(()=>{
    if (product.length >0 &&carditem) {
        getCard()
    }
    
},[carditem,product])


    return product.length >0 &&carditem ? (
        <div className="flex flex-col md:flex-row py-16 max-w-6xl w-full px-6 mx-auto">
            <div className='flex-1 max-w-4xl'>
                <h1 className="text-3xl font-medium mb-6">
                    Shopping Cart <span className="text-sm text-blue-500">{getcardcount()} Items</span>
                </h1>

                <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
                    <p className="text-left">Product Details</p>
                    <p className="text-center">Subtotal</p>
                    <p className="text-center">Action</p>
                </div>

                {cardArray.map((product, index) => (
                    <div key={index} className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3">
                        <div className="flex items-center md:gap-6 gap-3">
                            <div onClick={()=>{navigate(`/products/${product.category.toLowerCase()}/${product._id}`);scrollTo(0,0) }} className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded overflow-hidden">
                                <img className="max-w-full h-full object-cover" src={product.image[0]} alt={product.name} />
                            </div>
                            <div>
                                <p className="hidden md:block font-semibold">{product.name}</p>
                                <div className="font-normal text-gray-500/70">
                                    <p>size: <span>{product.size || "N/A"}</span></p>
                                    <div className='flex items-center'>
                                        <p>Qty:</p>
                                        <select onChange={(e)=>updateproduct(product._id,Number(e.target.value))} value={carditem[product._id]} className='outline-none'>
                                            {Array(carditem[product._id]>9 ? carditem[product._id] : 9).fill('').map((_, index) => (
                                                <option key={index} value={index + 1}>{index + 1}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p className="text-center">Rs {product.offerPrice * product.quantity}</p>
                        <button onClick={()=>removecarditem(product._id)} className="cursor-pointer mx-auto">
                            <img className="inline-block w-6 h-6" src={assets.remove_icon} alt="remove" />
                        </button>
                    </div>)
                )}

                <button onClick={()=>{navigate("/products");scrollTo(0,0)}} className="group cursor-pointer flex items-center mt-8 gap-2 text-blue-500 font-medium">
                    <img className="group-hover:-translate-x-1 transition" src={assets.arrow_right_icon_colored} alt="" />
                    Continue Shopping
                </button>

            </div>

            <div className="max-w-[360px] w-full bg-gray-100/40 p-5 max-md:mt-16 border border-gray-300/70">
                <h2 className="text-xl md:text-xl font-medium">Order Summary</h2>
                <hr className="border-gray-300 my-5" />

                <div className="mb-6">
                    <p className="text-sm font-medium uppercase">Delivery Address</p>
                    <div className="relative flex justify-between items-start mt-2">
                        {/* <p className="text-gray-500">No address found</p>
                        <button onClick={() => setShowAddress(!showAddress)} className="text-indigo-500 hover:underline cursor-pointer">
                            Change
                        </button>
                        {showAddress && (
                            <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full">
                                <p onClick={() => setShowAddress(false)} className="text-gray-500 p-2 hover:bg-gray-100">
                                    New York, USA
                                </p>
                                <p onClick={() => setShowAddress(false)} className="text-indigo-500 text-center cursor-pointer p-2 hover:bg-indigo-500/10">
                                    Add address
                                </p>
                            </div>
                        )} */}
                          
                         <input
                         onChange={(e)=>{setadress(e.target.value) }}
                         
                         className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500 border p-2 rounded-lg border-gray-200"
                          type="text" placeholder="Enter Adress" />
                    </div>

                    <p className="text-sm font-medium uppercase mt-6">Payment Method</p>

                    <select className="w-full border border-gray-300 bg-white px-3 py-2 mt-2 outline-none">
                        <option value="COD">Cash On Delivery</option>
                        <option value="Online">Online Payment</option>
                    </select>
                </div>

                <hr className="border-gray-300" />

                <div className="text-gray-500 mt-4 space-y-2">
                    <p className="flex justify-between">
                        <span>Price</span><span>Rs {gettotalcost()}</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Delivery charges</span><span className="text-green-600">Rs 70</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Tax (2%)</span><span>Rs {gettotalcost()*2/100}</span>
                    </p>
                    <p className="flex justify-between text-lg font-medium mt-3">
                        <span>Total Amount:</span><span>Rs {gettotalcost()}</span>
                    </p>
                </div>

                <button className="w-full py-3 mt-6 cursor-pointer bg-blue-500 hover:bg-blue-600 rounded shadow-xl shadow-blue-500/30 text-white font-medium  transition">
                    Place Order
                </button>
            </div>
        </div>
    ) : null
}

export default Card;