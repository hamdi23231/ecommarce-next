import FeaturdProducts from "./_components/FeaturdProducts/FeaturdProducts";
import Slider from "./_components/slider/slider";
import img1 from "./assets/images/slide-1.jpg";
import img2 from "./assets/images/slide-2.jpg";
import img3 from "./assets/images/slide-3.jpg";

import HomeCategories from "./_components/HomeCategories/HomeCategories";


export default function Home() {
  return (
    <>
    <div className="w-full overflow-hidden">
    <Slider listOfImage={[ img1.src, img2.src , img3.src]}/>
    </div>
    <HomeCategories/>
       <FeaturdProducts/>
    </>
  )
}