import { useEffect, useState } from "react";
import { useAppContext } from "../context/Appcontext";

const LoginForm = () => {
    const [state, setState] = useState("login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] =useState("");
    const{setShowuserlogin}=useAppContext()

    return (
        <div onClick={()=>setShowuserlogin(false)} className="fixed top-0 buttom-0 left-0 right-0 z-30 flex item-center text-sm text-gray-600 bg-black/50 h-full ">
        <form onClick={(event)=>event.stopPropagation()} className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl border border-gray-200 bg-gray-300">
            <p className="text-2xl font-medium m-auto">
                <span className="text-blue-500 hover:text-blue-400] ">User</span> {state === "login" ? "Login" : "Sign Up"}
            </p>
            {state === "register" && (
                <div className="w-full">
                    <p>Name</p>
                    <input onChange={(e) => setName(e.target.value)} value={name} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500 bg-white" type="text" required />
                </div>
            )}
            <div className="w-full ">
                <p>Email</p>
                <input onChange={(e) => setEmail(e.target.value)} value={email} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500 bg-white" type="email" required />
            </div>
            <div className="w-full ">
                <p>Password</p>
                <input onChange={(e) => setPassword(e.target.value)} value={password} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500 bg-white" type="password" required />
            </div>
            {state === "register" ? (
                <p>
                    Already have account? <span onClick={() => setState("login")} className="text-blue-500  cursor-pointer">click here</span>
                </p>
            ) : (
                <p>
                    Create an account? <span onClick={() => setState("register")} className="text-blue-500  cursor-pointer">click here</span>
                </p>
            )}
            <button className="bg-blue-500 shadow-lg shadow-blue-500/30 transition-all text-white w-full py-2 rounded-md cursor-pointer">
                {state === "register" ? "Create Account" : "Login"}
            </button>
        </form>
        </div>
    );
};
export default LoginForm