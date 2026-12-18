import { Dosis } from 'next/font/google';

import { ArrowRight } from 'lucide-react';


const dosis = Dosis({
  subsets: ['latin'] ,
});

export default function Section2() {

    return (
        <div className={`${dosis.className} relative flex flex-col w-full h-480 md:h-360 lg:h-230 flex items-center pt-25 overflow-x-hidden`}>
            <img className="hidden md:block absolute top-25 left-0 h-20 xl:h-30" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/tree-doth.png" />
            <img className="hidden md:block absolute top-20 right-0 h-50 xl:h-60" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/black-cat.png" />

            <h4 data-reveal="slideUp" className="text-[#EF6024] text-lg font-bold mb-[10px] text-[18px]">Upcoming Events!</h4>
            <h2 data-reveal="slideUp" className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] font-bold leading-[50px] xl:leading-[72px] mb-[25px] text-center">Ongoing Events!</h2>
            <p data-reveal="slideUp" className="text-[#5F5F5F] text-sm sm:text-md xl:text-xl whitespace-nowrap text-center">Kindergarten is an early childhood educational environment where most <br/>young children engage in foundational learning experiences.</p>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-[30px]">
                <div className="group h-120 flex items-center flex-col relative mt-6 mx-4 md:mx-0 overflow-hidden">
                    <div className="h-80 md:h-68 w-160 md:w-92 rounded-2xl overflow-hidden">
                        <img className="h-full w-full object-cover scale-105 group-hover:translate-x-2 transition-transform duration-800 ease-out" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-8-380x250.jpg" />
                    </div>

                    <div className="py-2 px-5 rounded-xl bg-[#A4BC2E] absolute top-3 right-3 text-white font-semibold text-[14px]">Education</div>

                    <div className="mx-10 md:mx-0 bg-white h-66 md:w-80 rounded-2xl absolute top-50 flex flex-col justify-center px-8 shadow-[0_0_15px_rgba(0,0,0,0.2)]">

                        <div className="bg-[#F9B001] text-center h-20 w-14 rounded-xl absolute bottom-54 right-8 text-white flex flex-col font-bold text-[32px]"><span className="bg-[#F15F25] h-8 w-full rounded-t-xl text-[15px] flex justify-center items-center">JAN</span>01</div>

                        <span className="text-[#F15F25] text-[16px] font-bold">$69.00</span>
                        <a href="#" className="text-[#343434] text-[26px] font-bold underline decoration-3 underline-offset-3 decoration-transparent hover:decoration-[#EF6024] transition-all duration-600">Garden Party</a>
                        <p className="text-[#5F5F5F] text-lg text-[18px] mt-[10px]">Join us for a delightful day of fun and learning at our annual Little Learners Day! This special event...</p>
                        <p className="text-[#343434] text-[16px] mt-[15px] mb-[10px] font-bold"><span className=" text-[#F15F25] text-[16px]">Venue :</span> Mellow Function Rooms</p>
                    </div>

                    <div className={`h-12 w-12 rounded-2xl cursor-pointer absolute top-99 flex items-center justify-center`}>
                        <ArrowRight size={30} color="white"/>
                    </div>
                </div>


                <div className="group h-120 flex items-center flex-col relative mt-6 mx-4 md:mx-0 overflow-hidden">
                    <div className="h-80 md:h-68 w-160 md:w-92 rounded-2xl overflow-hidden">
                        <img className="h-full w-full object-cover scale-105 group-hover:translate-x-2 transition-transform duration-800 ease-out" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-6-380x250.jpg" />
                    </div>

                    <div className="py-2 px-5 rounded-xl bg-[#A4BC2E] absolute top-3 right-3 text-white font-semibold text-[14px]">Development</div>

                    <div className="mx-10 md:mx-0 bg-white h-66 md:w-80 rounded-2xl absolute top-50 flex flex-col justify-center px-8 shadow-[0_0_15px_rgba(0,0,0,0.2)]">

                        <div className="bg-[#F9B001] text-center h-20 w-14 rounded-xl absolute bottom-54 right-8 text-white flex flex-col font-bold text-[32px]"><span className="bg-[#F15F25] h-8 w-full rounded-t-xl text-[15px] flex justify-center items-center">JAN</span>01</div>

                        <span className="text-[#F15F25] text-[16px] font-bold">$59.00</span>
                        <a href="#" className="text-[#343434] text-[26px] font-bold underline decoration-3 underline-offset-3 decoration-transparent hover:decoration-[#EF6024] transition-all duration-600">Nature Adventures</a>
                        <p className="text-[#5F5F5F] text-lg text-[18px] mt-[10px]">Join us for a delightful day of fun and learning at our annual Little Learners Day! This special event...</p>
                        <p className="text-[#343434] text-[16px] mt-[15px] mb-[10px] font-bold"><span className=" text-[#F15F25] text-[16px]">Venue :</span> Mellow Function Rooms</p>
                    </div>

                    <div className={`h-12 w-12 rounded-2xl cursor-pointer absolute top-99 flex items-center justify-center`}>
                        <ArrowRight size={30} color="white"/>
                    </div>
                </div>


                <div className="group h-120 flex items-center flex-col relative mt-6 mx-4 md:mx-0 overflow-hidden">
                    <div className="h-80 md:h-68 w-160 md:w-92 rounded-2xl overflow-hidden">
                        <img className="h-full w-full object-cover scale-105 group-hover:translate-x-2 transition-transform duration-800 ease-out" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-6-380x250.jpg" />
                    </div>

                    <div className="py-2 px-5 rounded-xl bg-[#A4BC2E] absolute top-3 right-3 text-white font-semibold text-[14px]">Classroom</div>

                    <div className="mx-10 md:mx-0 bg-white h-66 md:w-80 rounded-2xl absolute top-50 flex flex-col justify-center px-8 shadow-[0_0_15px_rgba(0,0,0,0.2)]">

                        <div className="bg-[#F9B001] text-center h-20 w-14 rounded-xl absolute bottom-54 right-8 text-white flex flex-col font-bold text-[32px]"><span className="bg-[#F15F25] h-8 w-full rounded-t-xl text-[15px] flex justify-center items-center">JAN</span>01</div>

                        <span className="text-[#F15F25] text-[16px] font-bold">$49.00</span>
                        <a href="#" className="text-[#343434] text-[26px] font-bold underline decoration-3 underline-offset-3 decoration-transparent hover:decoration-[#EF6024] transition-all duration-600">Summer Camp</a>
                        <p className="text-[#5F5F5F] text-lg text-[18px] mt-[10px]">Join us for a delightful day of fun and learning at our annual Little Learners Day! This special event...</p>
                        <p className="text-[#343434] text-[16px] mt-[15px] mb-[10px] font-bold"><span className=" text-[#F15F25] text-[16px]">Venue :</span> Mellow Function Rooms</p>
                    </div>

                    <div className={`h-12 w-12 rounded-2xl cursor-pointer absolute top-99 flex items-center justify-center`}>
                        <ArrowRight size={30} color="white"/>
                    </div>
                </div>
            </div>

        </div>
    )
}