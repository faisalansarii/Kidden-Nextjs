import { Dosis } from 'next/font/google';
import { PhoneCall , Shirt } from 'lucide-react';
import { Building } from 'lucide-react';

const dosis = Dosis({
  subsets: ['latin'] ,
});

export default function Section2() {

    return (
            <div className={`${dosis.className} mt-20 w-full h-280 xl:h-200 flex flex-col xl:flex-row justify-center items-center overflow-hidden`}>
                <div data-reveal="slideUp" className="relative h-[640px] w-90 sm:w-120 xl:w-140">
                    <img className="h-110 sm:h-130 lg:h-145 sm:w-125" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/about-girl.png"/>
                    <img data-reveal="giraffe" className="absolute z-10 h-80 sm:h-100 lg:h-110 top-32 right-6 sm:right-26" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/giraffe.png"/>
                    <img data-reveal="smallImgs" data-threshold="1" className="absolute z-10 h-12 top-36 left-5" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/element-3.png" />
                    <img data-reveal="smallImgs" data-threshold="1" data-delay="700ms" className="h-15 lg:h-20 absolute z-10 top-64 sm:right-100 xl:right-120" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/element-1.png"/>
                    <img data-reveal="smallImgs" data-threshold="1" data-delay="1400ms" className="h-18 lg:h-24 absolute z-10 top-96 left-7" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/element-10.png"/>
                </div>


                <div data-reveal="slideUp" className="sm:ml-6 flex flex-col justify-center h-full w-full xl:w-150 h-full px-4 sm:px-5 xl:px-0 self-start">
                    <h4 className="text-[#EF6024] text-lg font-bold mb-[10px] text-[18px]">Learning Is An Adventure!</h4>
                    <h2 className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] font-bold leading-[50px] lg:leading-[72px] mb-[20px] whitespace-nowrap w-fit xl:w-140">Where Little Hands<br/>Create Big Dreams!</h2>
                    <p className="text-[#5F5F5F] text-sm sm:text-md xl:text-xl w-fit mb-[30px]">Kindergarten is an early childhood educational environment where most young<br className="hidden min[470px]:block"/> children, typically aged 4 to 6, engage in foundational learning experiences. The<br className="hidden min[470px]:block"/> focus is on fostering social, emotional, cognitive, and physical development<br className="hidden min[470px]:block"/> through a mix of structured activities and play.</p>

                    <div className="mb-10 flex flex-col sm:flex-row gap-6 sm:gap-30">
                        <div className="flex gap-3">
                            <Building size={40} className="mt-2 text-[#EF6024]" />
                            <h3 className="text-[#343434] text-[20px] font-bold mb-[10px] whitespace-nowrap">Fully Home Like <br/>Environment</h3>
                        </div>

                        <div className="flex gap-3">
                            <Shirt size={40} className="mt-2 text-[#EF6024]" />
                            <h3 className="text-[#343434] text-[20px] font-bold mb-[10px]">100% Quaity Safety <br/>And Security</h3>
                        </div>
                    </div>


                    <div className="flex flex-col sm:flex-row gap-6 sm:gap-15">
                       
                        <a href="#"
                            className="group relative overflow-hidden flex 
                            h-13 w-40 items-center justify-center rounded-xl
                            bg-[#EF6024] text-[15px] font-bold text-white shadow-[inset_0_-3px_0_0_#F9B001]">

                            <span className="relative z-10">More About Us!</span>

                            <div className="flex absolute -inset-x-4 inset-y-0">
                                <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-0 group-hover:-translate-y-4"></span>
                                <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-100 group-hover:-translate-y-4"></span>
                                <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-200 group-hover:-translate-y-4"></span>
                                <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-300 group-hover:-translate-y-4"></span>
                            </div>
                        </a>
                        
                        <div className="flex gap-3">
                            <PhoneCall size={40} className="mt-2 text-[#EF6024]"/>

                            <div className="flex flex-col">
                                <span className="text-[#343434] font-semibold text-[16px]">Call For Booking</span>
                                <span className="text-[#F9B001] text-[28px] font-bold">123-456-7890</span>
                            </div>
                        </div>
                    </div>

                </div>  
            </div>
    )
}