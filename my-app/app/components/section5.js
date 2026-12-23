import { Dosis } from 'next/font/google';

const dosis = Dosis({
  subsets: ['latin'] ,
});

export default function Section5() {

    return (
            <div className={`${dosis.className} relative bg-[#F0EFEB] w-full h-280 lg:h-210 flex flex-col lg:flex-row gap-12 lg:gap-6 justify-center lg:items-center py-20 overflow-x-hidden`}>
                <img className="absolute top-2 right-0 h-45 hidden lg:block" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/snake.png" />
                <div className="flex self-center relative h-fit w-fit">
                    <img data-reveal="slideUp" className="h-130 xl:h-150 w-110 xl:w-130" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/about-boy.png"/>
                    <img data-reveal="alligator" className="absolute z-10 h-60 xl:h-76 bottom-12 lg:bottom-12 xl:bottom-14 right-5 lg:right-2" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/alligator.png"/>
                </div>


                <div data-reveal="slideUp" className="ml-10 mr-10 md:mr-0 flex flex-col justify-center h-full w-fit h-full">
                    <h4 className="text-[#EF6024] text-lg font-bold mb-[10px] text-[18px] w-fit">Learning Is An Adventure!</h4>
                    <h2 className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] font-bold leading-[50px] xl:leading-[72px] mb-[20px] whitespace-nowrap w-fit">A Safe Place to <br/>Learn and Grow!</h2>
                    <p className="text-[#5F5F5F] text-sm sm:text-md xl:text-xl mb-[30px] md:w-130">Kindergarten is an early childhood educational environment where most young children engage in foundational learning experiences.</p>

                    <div className="w-full mb-3">
                        <p className="text-[18px] text-[#343434] font-semibold">Experinces</p>
                        <div className="w-full bg-black/10 h-2 rounded-2xl outline outline-2 outline-black/10 outline-offset-4">
                            <div data-reveal="percentageBar" data-threshold="0.1" className="w-[90%] bg-[#A5BE25] h-full rounded-2xl origin-left"></div>
                        </div>
                    </div>

                    <div className="w-full mb-10">
                        <p className="text-[18px] text-[#343434] font-semibold">Creativity</p>
                        <div className="w-full bg-black/10 h-2 rounded-2xl outline outline-2 outline-black/10 outline-offset-4">
                            <div data-reveal="percentageBar" data-threshold="0.1" className="w-[75%] bg-[#F9B001] h-full rounded-2xl origin-left"></div>
                        </div>
                    </div>


                    <a href="#"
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
                    </a>
                </div>
            </div>
    )
}