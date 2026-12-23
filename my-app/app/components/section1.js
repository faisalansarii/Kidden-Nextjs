import { Dosis } from 'next/font/google';
import Link from 'next/link';

const dosis = Dosis({
  subsets: ['latin'] ,
});

export default function Section1() {

    return (
        <div className={`${dosis.className} relative w-full h-[435px] xl:h-[540px] 2xl:h-[670px] bg-[#FFDC82] flex overflow-hidden px-8 xl:px-0 justify-center`}>

            <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/pattern-1.png" 
                    className="absolute bg-[#FFE39F]" />

            <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/hero-bottom-shape-01.png" 
                    className="absolute bottom-5 md:bottom-7 lg:bottom-15 w-full" />

            <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/hero-bottom-shape-02.png" 
                    className="z-30 absolute bottom-0 h-[50%] md:h-[60%] lg:h-[70%] object-cover" />




            <div data-reveal="slideUp" className="z-50 flex flex-col justify-center h-full w-fit xl:w-140 h-full ml-2 sm:ml-20">
                <h4 className="text-[#EF6024] text-lg font-bold mb-[10px] text-[18px] w-fit xl:w-full">Learning Is An Adventure!</h4>
                <h2 className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[68px] font-bold leading-[50px] xl:leading-[72px] mb-[20px] whitespace-nowrap tracking-[-1px] w-fit xl:w-full">Where Every Child<br/> Plays To Learn!</h2>
                <p className="text-[#5F5F5F] text-sm sm:text-md xl:text-xl font-semibold mb-[30px] lg:w-110 xl:w-full">Kindergarten is an early childhood educational environment where most young children engage in learning experiences.</p>


                <Link href="/online-admission"
                  className="group relative overflow-hidden flex 
                  h-13 w-40 items-center justify-center rounded-xl
                  bg-[#EF6024] text-[15px] font-bold text-white shadow-[inset_0_-3px_0_0_#F9B001]">

                    <span className="relative z-10">Enroll Your Kid!</span>

                    <div className="flex absolute -inset-x-4 inset-y-0">
                        <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-0 group-hover:-translate-y-4"></span>
                        <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-100 group-hover:-translate-y-4"></span>
                        <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-200 group-hover:-translate-y-4"></span>
                        <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-300 group-hover:-translate-y-4"></span>
                    </div>
                </Link>
            </div>

            <div className="z-20 hidden lg:block relative mt-20 ml-20 w-110 xl:w-150 2xl:w-180">
                <img data-reveal="heroBoy" className="h-90 xl:h-120 2xl:h-150" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/hero-boy.png"/>
                <img className="h-40 xl:h-60 2xl:h-90 2xl:w-105 absolute z-10 top-12 right-0 2xl:right-10" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/hero-shape.png" />
                <img data-reveal="heroGirl" className="h-90 xl:h-120 2xl:h-150 absolute z-10 top-0 left-40 xl:left-50" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/hero-girl.png"/>
                <img className="h-20 xl:h-25 2xl:h-30 2xl:w-42 absolute z-20 top-28 xl:top-38 2xl:top-[30%] right-95 xl:right-125 2xl:right-155 animate-[enrollImg_2s_linear_infinite]" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/enroll.png"/>
            </div>
        </div>    
    )
}