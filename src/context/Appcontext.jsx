import { useEffect, useState } from "react";
import { useContext } from "react";
import { use } from "react";
import { createContext } from "react";
import { useNavigate } from "react-router-dom";
import { SmufData } from "../assets/assets";
// import {}

export const AppContext=createContext()

export const AppContextProvider=({children})=>{
 const navigate=useNavigate()
 
 const [user,setuser]=useState(false)

 const [isAdmin,setisAdmin]=useState(false)
 const [Showuserlogin,setShowuserlogin]=useState(false)
const [product,setproducts]=useState([])
const [carditem,setcarditem]=useState({})
const [searchqure,setsearchqure]=useState([])

 const usefetch=async ()=>{

    setproducts(SmufData )
 }

// Add prodect to card 

const Addtocard=(itemid)=>{
    let carddata=structuredClone(carditem)
    if(carddata[itemid]){
        carddata[itemid]+=1;
    }else{
        carddata[itemid]=1
    }
    setcarditem(carddata)
    // toast.success("Added to card")
}

// Update product to card

const updateproduct=(itemid,Quantity)=>{
     let carddata=structuredClone(carditem)
   carddata[itemid]=Quantity;
    setcarditem(carddata)
    // toast.success("Update product")
}

// remove carditem from product
const removecarditem=(itemid)=>{
     let carddata=structuredClone(carditem)
    if(carddata[itemid]){
        carddata[itemid]-=1;
    }if(carddata[itemid]==0){
        delete carddata[itemid]
    }
    setcarditem(carddata)
    // toast.success("Item removed ")
}

const getcardcount=()=>{
    let total=0;
    for(const item in carditem){
        total+=carditem[item];
    }
    return total;
}
const gettotalcost=()=>{
    let totalamout=0;
    for (const item in carditem) {
        let iteminfo=product.find((ele)=>ele._id===item)
          
        if(carditem[item]>0){
            totalamout+=iteminfo.offerPrice*carditem[item]
        }
    }
    return Math.floor(totalamout*100)/100
}


 useEffect(()=>{ 
//   gettotalcost();
    usefetch()
 },[])

 
 const values={user,setuser,isAdmin,setisAdmin,navigate,setShowuserlogin,Showuserlogin,product ,carditem, Addtocard,updateproduct,
    removecarditem,searchqure,setsearchqure,getcardcount,gettotalcost}
 return  <AppContext.Provider value={values}>
          {children}
 </AppContext.Provider>
}
export const useAppContext=()=>{

    return useContext(AppContext)
} 