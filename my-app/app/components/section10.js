import { Dosis } from 'next/font/google';

import { ArrowRight , UserRound , CalendarDays } from 'lucide-react';

const dosis = Dosis({
  subsets: ['latin'] ,
});

export default function Section10() {

    return (
        <div className={`${dosis.className} relative flex flex-col w-full h-520 md:h-380 lg:h-230 xl:h-250 flex items-center pt-25 overflow-x-hidden`}>
            <img className="hidden md:block absolute top-25 left-0 h-30 xl:h-40" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/bear-in-tree.png" />
            <img className="hidden md:block absolute top-20 right-0 h-20 xl:h-30" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/tree-doth-right.png" />

            <h4 data-reveal="slideUp" className="text-[#EF6024] text-lg font-bold mb-[10px] text-[18px]">Blog New Articles!</h4>
            <h2 data-reveal="slideUp" className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] font-bold leading-[50px] xl:leading-[72px] mb-[25px] text-center ">Explore Blogs<br/> And News!</h2>
            <p data-reveal="slideUp" className="text-[#5F5F5F] text-sm sm:text-md xl:text-xl text-center">Kindergarten is an early childhood educational environment where most <br className="hidden min-[420px]:block" />young children engage in foundational learning experiences.</p>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-[30px]">
                <div className="h-130 flex items-center flex-col relative mt-6 mx-4 md:mx-0 overflow-hidden group">
                    <div className="h-80 md:h-68 w-160 md:w-92 rounded-2xl overflow-hidden">
                        <img className="h-full w-full object-cover scale-105 group-hover:translate-x-2 transition-transform duration-800 ease-out" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-8-380x250.jpg" />
                    </div>

                    <a href="#" className="py-2 px-6 rounded-xl bg-[#EF6024] absolute top-3 right-3 text-white font-semibold text-[14px] hover:bg-[#F9B001] transition-all duration-500">Education</a>

                    <div className="mx-10 md:mx-0 bg-white h-74 md:w-80 rounded-2xl absolute top-50 flex flex-col justify-center px-8 shadow-[0_0_15px_rgba(0,0,0,0.2)]">
                        <div className="text-[15px] flex gap-6 mb-3">
                            <a href="#" className="flex items-center gap-2"><UserRound size={16} className="text-[#EF6024]" />Dynamiclayers</a>
                            <a href="#" className="flex items-center gap-2 whitespace-nowrap"><CalendarDays size={16} className="text-[#EF6024]" />August 13, 2024</a>
                        </div>

                        <a href="#" className="text-[#343434] text-[24px] font-bold tracking-[-1px] underline decoration-2 underline-offset-2 decoration-transparent hover:decoration-[#EF6024] transition-all duration-600">Discovering The Joys Of Child Kindergarten...</a>
                        <p className="text-[#5F5F5F] text-lg text-[18px] mt-[10px]">The digital landscape is vast and changing, presenting for businesses. From social media platforms...</p>
                        <a href="#" className="text-[#343434] text-[16px] mt-[15px] font-semibold flex hover:text-[#F15F25] duration-300 group/arrow">Read More<ArrowRight className="ml-1 group-hover/arrow:translate-x-1 duration-300" /></a>
                    </div>

                    <div className={`h-12 w-12 rounded-2xl cursor-pointer absolute top-99 flex items-center justify-center`}>
                        <ArrowRight size={30} color="white"/>
                    </div>
                </div>


                <div className="h-130 flex items-center flex-col relative mt-6 mx-4 md:mx-0 overflow-hidden group">
                    <div className="h-80 md:h-68 w-160 md:w-92 rounded-2xl overflow-hidden">
                        <img className="h-full w-full object-cover scale-105 group-hover:translate-x-2 transition-transform duration-800 ease-out" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-7-768x480.jpg" />
                    </div>

                    <a href="#" className="py-2 px-6 rounded-xl bg-[#EF6024] absolute top-3 right-3 text-white font-semibold text-[14px] hover:bg-[#F9B001] transition-all duration-500">Development</a>

                    <div className="mx-10 md:mx-0 bg-white h-74 md:w-80 rounded-2xl absolute top-50 flex flex-col justify-center px-8 shadow-[0_0_15px_rgba(0,0,0,0.2)]">
                        <div className="text-[15px] flex gap-6 mb-3">
                            <a href="#" className="flex items-center gap-2"><UserRound size={16} className="text-[#EF6024]" />Dynamiclayers</a>
                            <a href="#" className="flex items-center gap-2 whitespace-nowrap"><CalendarDays size={16} className="text-[#EF6024]" />August 13, 2024</a>
                        </div>

                        <a href="#" className="text-[#343434] text-[24px] font-bold tracking-[-1px] underline decoration-2 underline-offset-2 decoration-transparent hover:decoration-[#EF6024] transition-all duration-600">Kindergarten: Learning And  Play Come Toget...</a>
                        <p className="text-[#5F5F5F] text-lg text-[18px] mt-[10px]">The digital landscape is vast and changing, presenting for businesses. From social media platforms...</p>
                        <a href="#" className="text-[#343434] text-[16px] mt-[15px] font-semibold flex hover:text-[#F15F25] duration-300 group/arrow">Read More<ArrowRight className="ml-1 group-hover/arrow:translate-x-1 duration-300" /></a>

                    </div>

                    <div className={`h-12 w-12 rounded-2xl cursor-pointer absolute top-99 flex items-center justify-center`}>
                        <ArrowRight size={30} color="white"/>
                    </div>
                </div>


                <div className="h-130 flex items-center flex-col relative mt-6 mx-4 md:mx-0 overflow-hidden group">
                    <div className="h-80 md:h-68 w-160 md:w-92 rounded-2xl overflow-hidden">
                        <img className="h-full w-full object-cover scale-105 group-hover:translate-x-2 transition-transform duration-800 ease-out" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-6-380x250.jpg" />
                    </div>

                    <a href="#" className="py-2 px-6 rounded-xl bg-[#EF6024] absolute top-3 right-3 text-white font-semibold text-[14px] hover:bg-[#F9B001] transition-all duration-500">Classroom</a>

                    <div className="mx-10 md:mx-0 bg-white h-74 md:w-80 rounded-2xl absolute top-50 flex flex-col justify-center px-8 shadow-[0_0_15px_rgba(0,0,0,0.2)]">
                        <div className="text-[15px] flex gap-6 mb-3">
                            <a href="#" className="flex items-center gap-2"><UserRound size={16} className="text-[#EF6024]" />Dynamiclayers</a>
                            <a href="#" className="flex items-center gap-2 whitespace-nowrap"><CalendarDays size={16} className="text-[#EF6024]" />August 13, 2024</a>
                        </div>
                        
                        <a href="#" className="text-[#343434] text-[24px] font-bold tracking-[-1px] underline decoration-2 underline-offset-2 decoration-transparent hover:decoration-[#EF6024] transition-all duration-600">Creating Friendships And Memories In Schoo...</a>
                        <p className="text-[#5F5F5F] text-lg text-[18px] mt-[10px]">The digital landscape is vast and changing, presenting for businesses. From social media platforms...</p>
                        <a href="#" className="text-[#343434] text-[16px] mt-[15px] font-semibold flex hover:text-[#F15F25] duration-300 group/arrow">Read More<ArrowRight className="ml-1 group-hover/arrow:translate-x-1 duration-300" /></a>
                    </div>

                    <div className={`h-12 w-12 rounded-2xl cursor-pointer absolute top-99 flex items-center justify-center`}>
                        <ArrowRight size={30} color="white"/>
                    </div>
                </div>
            </div>

        </div>
    )
}