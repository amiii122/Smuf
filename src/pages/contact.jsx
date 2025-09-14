import "./index.css"
export default function ContactUs(){

return (
 <div className="contactus mt-12 rounded-2xl bg-gray-100">
    <div className="child">
          <div className="top  flex flex-col items-center justify-center">
               <h1 className="text-black text-5xl  font-normal px-8  font-[700] ">Contact us</h1>
               <div className="mx-3">
                    <p className="text-[12px] mt-3 ">Got a craving, an idea, or just want to say hello ? We're only a message away! </p>
               </div>
               

             </div>
          <div className="butoom flex flex-col lg:flex-row ">
            <div className="w-full px-8 py-5 buttom-0">
              <form onClick={(event)=>event.stopPropagation()} className="flex flex-col gap-10 " action="">
             <input  className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500 border-b-1 p-2 rounded-lg border-gray-700"
              placeholder="Name" type="text" required/>
             <input  className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500 border-b-1 p-2 rounded-lg border-gray-700"
              placeholder="Email" type="email" required/>
             <input   className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500 border-b-1 p-2 rounded-lg border-gray-700"
              placeholder="Message" type="text" required />
             <button className="bg-indigo-500 hover:bg-indigo-600 transition p-2 rounded-lg text-white text-md" type="submit">Send</button>
            </form>
            </div>
            <div  className="w-full flex flex-col gap-5 buttom-0 p-12">
                <div className="h-15 w-40  ">
                  <h3 className="font-semibold"> Visit Us</h3>
                  <p className="text-[10px]  bold">Kohat university of science and technology (KUST)</p>
                </div >
                <div className="h-15 w-40 ">
                  <h3 className="text-[13px] font-semibold py-1 text-md ">Talk to us</h3>
                  <p className="text-[10px]">+92 317 1942151</p>
                  <p className="text-[10px]">smufcafe@gmail.com</p>
                </div>
                <div>

                    {/* <a href=""> <img src="" alt="" /> </a>
                    <a href=""> <img src="" alt="" /> </a>
                    <a href=""> <img src="" alt="" /> </a> */}
                 
                </div>
            </div>
          </div>
    </div>

 </div>
);

}