import { Link, NavLink, Outlet } from "react-router-dom";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/Appcontext";

export default function AdminDasheBoard(){
    const {setisAdmin}=useAppContext()

const sidebarLinks = [
        { name: "Add product", path: "/admin", icon: assets.add_icon },
        { name: "Product list", path: "/admin/product-list", icon: assets.product_list_icon },
        { name: "Orders", path: "/admin/order", icon: assets.order_icon },
    ];
    return <>
       <div className="flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white ">
                <Link to={"/"}>
                    <img className="h-9 w-[9vw] h-[12vh]" src={assets.logo} alt="dummyLogoColored" />
                </Link>
                <div className="flex items-center gap-5 text-gray-500">
                    <p>Hi! Admin</p>
                    <button onClick={()=>{
                          setisAdmin(false)
                    }}   type="button" className="px-6 py-2 active:scale-95 transition bg-blue-500 rounded text-white shadow-lg shadow-blue-500/30 text-sm font-medium">log out</button>
                </div>
        </div>
            <div className="flex">
                <div className="md:w-64 w-16 border-r h-[550px] text-base border-gray-300 pt-4 flex flex-col transition-all duration-300">
                {sidebarLinks.map((item) => (
                    <NavLink to={item.path} key={item.name} end={item.path==="/admin"}
                        className={({isActive})=>`flex items-center py-3 px-4 gap-3 
                            ${isActive ? "border-r-4 md:border-r-[6px] bg-indigo-500/10 border-indigo-500 text-indigo-500"
                                : "hover:bg-gray-100/90 border-white text-gray-700"
                            }`
                        }
                    >
                        <img src={item.icon} alt="" />
                        <p className="md:block hidden text-center">{item.name}</p>
                    </NavLink>
                ))}
            </div>
             <Outlet/>
            </div>
           
           
    </>
}