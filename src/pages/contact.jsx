import "./index.css"
export default function ContactUs(){

return (
 <div className="contactus mt-12 rounded-2xl bg-gray-100">
    <div className="child">
          <div className="top  flex flex-col items-center justify-center">
               <h1 className="text-black text-5xl  font-normal px-8  font-[700] ">Contact us</h1>
               <div className="mx-3">
                    <p className="text-[12px] mt-3 ">Please feel free to contact us and we will get back to you as soon as  we can</p>
               </div>
               

             </div>
          <div className="butoom flex flex-col lg:flex-row ">
            <div className="w-full px-8 py-5 buttom-0">
              <form className="flex flex-col gap-10 " action="">
             <input  className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500 border-b-1 p-2 rounded-lg border-gray-700"
              placeholder="Name" type="text" />
             <input  className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500 border-b-1 p-2 rounded-lg border-gray-700"
              placeholder="Email" type="email" />
             <input   className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500 border-b-1 p-2 rounded-lg border-gray-700"
              placeholder="Message" type="text" />
             <button className="bg-gray-300 hover:bg-gray-400 transition p-2 rounded-lg text-md" type="submit">Send</button>
            </form>
            </div>
            <div  className="w-full flex flex-col gap-5 buttom-0 p-12">
                <div className="h-15 w-40  ">
                  <h3 className="font-semibold">visit us</h3>
                  <p className="text-[10px]  bold">kohat university of science and technology </p>
                </div >
                <div className="h-15 w-40 ">
                  <h3 className="text-[13px] font-semibold py-1 text-md ">Talk to us</h3>
                  <p className="text-[10px]">+92 346 #########</p>
                  <p className="text-[10px]">ak*****@gmail.com </p>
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