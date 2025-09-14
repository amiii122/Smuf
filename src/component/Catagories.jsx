  import {categories} from '../assets/assets'
import { useAppContext } from '../context/Appcontext'
import './index.css'
export default function Cataragore(){
    const {navigate}=useAppContext()
    
    return (
        <div className="mt-16">
            <p className="text-2xl md-text-3xl font-medium ">Categories</p>
            <div className="catagory">
              {categories.map((item,index)=>(

                <div key={index} className='catagory_item group cursor-pointer py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center'
                    style={{backgroundColor : item.bgColor}} 
                    onClick={()=>{
                        navigate(`/products/${item.path.toLowerCase()}`);
                        scrollTo(0,0)
                    }}
                >

                 <div className='abolute  w-full h-32 flex items-center justify-center  gap-3 '>
                     <img src={item.image} alt={item.text} className='group-hover:scale-108 transition max-w-28' />
                  </div>   
                
                <p className='text-sm font-medium capitalize'>{item.text}</p>
              </div>
              ))}
              
           
            </div>
        </div>
    )

}