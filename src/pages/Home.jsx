import Bestselleer from "../component/Bestseller"
import Cataragore from "../component/Catagories"
import FooterBiner from "../component/footerbiner"
import Mainbainer from "../component/Mainbainer"
export default function Home(){
    return <>
    <div className="">
         <Mainbainer/>
         <Cataragore/>
         <Bestselleer/>
         <FooterBiner/>

    </div>
      
    </>
}