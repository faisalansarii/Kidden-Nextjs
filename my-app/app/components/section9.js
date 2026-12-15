import { Dosis } from 'next/font/google';
import Card2 from "./card2.js"


const dosis = Dosis({
  subsets: ['latin'],
});


export default function Section9() {


  return (
    <div className={`${dosis.className} w-full h-full flex items-center justify-center mt-30 mb-10 relative`}>

        <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/cta-background.jpg" className="h-130 w-300" />
        
        <div className="absolute flex flex-col items-center justify-center h-130 w-300">
            <h4 className="z-50 text-[#EF6024] text-lg font-bold mb-[10px] text-[18px]">Learning Is An Adventure!</h4>
            <h2 className="z-50 text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] font-bold leading-[50px] xl:leading-[72px] mb-[25px] whitespace-nowrap text-center">Where Learning Is<br/>An Adventure!</h2>
            <p className="z-50 text-[#5F5F5F] text-sm sm:text-md xl:text-xl mb-[30px] whitespace-nowrap text-center">Kindergarten is an early childhood educational environment<br/> where most young children engage in foundational</p>
            <button className="z-50 text-white font-semibold bg-[#EF6024] px-10 py-3 rounded-xl cursor-pointer">Apply For Admission</button>

            <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/cta-bottom-shape.png" className="hidden lg:block absolute top-95"/>

            <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/cta-illustration-01.png" className="hidden sm:block absolute h-30 lg:h-70 w-36 lg:w-76 right-50 left-80 md:left-50 lg:left-15 bottom-5 z-50"/>
            <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/cta-illustration-02.png" className="hidden sm:block absolute h-30 lg:h-70 w-36 lg:w-76 right-80 md:right-50 lg:right-15 bottom-5 z-50"/>
        </div>
    </div>
  );
}