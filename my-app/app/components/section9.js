import { Dosis } from 'next/font/google';
import Card2 from "./card2.js"


const dosis = Dosis({
  subsets: ['latin'],
});


export default function Section9() {


  return (
    <div className={`${dosis.className} w-full h-full flex items-center justify-center mt-25 mb-10 relative overflow-x-hidden`}>

        <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/cta-background.jpg" className="h-150 w-300 object-cover" />
        
        <div className="absolute flex flex-col items-center justify-center h-130 w-300">
            <h4 data-reveal="slideUp" className="z-50 text-[#EF6024] text-lg font-bold mb-[10px] text-[18px]">Learning Is An Adventure!</h4>
            <h2 data-reveal="slideUp" className="z-50 text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] font-bold leading-[50px] xl:leading-[72px] mb-[25px] whitespace-nowrap text-center">Where Learning Is<br/>An Adventure!</h2>
            <p data-reveal="slideUp" className="z-50 text-[#5F5F5F] text-sm sm:text-md xl:text-xl mb-[30px] whitespace-nowrap text-center">Kindergarten is an early childhood educational environment<br/> where most young children engage in foundational</p>

            <a data-reveal="slideUp" href="#"
                className="group relative overflow-hidden flex 
                h-13 w-48 items-center justify-center rounded-xl z-50
                bg-[#EF6024] text-[15px] font-bold text-white shadow-[inset_0_-3px_0_0_#F9B001]">

                <span className="relative z-10">Apply For Admission</span>

                <div className="flex absolute -inset-x-4 inset-y-0">
                    <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-0 group-hover:-translate-y-4"></span>
                    <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-100 group-hover:-translate-y-4"></span>
                    <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-200 group-hover:-translate-y-4"></span>
                    <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-300 group-hover:-translate-y-4"></span>
                </div>
            </a>

            <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/cta-bottom-shape.png" className="hidden lg:block absolute top-95"/>

            <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/cta-illustration-01.png" className="hidden sm:block absolute h-30 lg:h-70 w-36 lg:w-76 right-50 left-80 md:left-50 lg:left-15 bottom-5 z-50"/>
            <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/cta-illustration-02.png" className="hidden sm:block absolute h-30 lg:h-70 w-36 lg:w-76 right-80 md:right-50 lg:right-15 bottom-5 z-50"/>
        </div>
    </div>
  );
}