import { ArrowRight } from 'lucide-react';
import { Dosis } from 'next/font/google';


const dosis = Dosis({
  subsets: ['latin'] ,
});


export default function Card2({img , age , heading , description , color1 , color2}) {
    return (
        <div className={`${dosis.className} group h-120 md:h-115 flex items-center flex-col relative mt-6 mx-4 md:mx-0`}>
        <div className="overflow-hidden rounded-2xl">
            <img draggable={false} className="h-80 w-140 sm:w-150 md:w-95 rounded-2xl object-cover scale-105 group-hover:translate-x-2 transition-transform duration-800 ease-out select-none" src={img} />
        </div>

            <div className={`${color1} h-65 md:h-66 mx-10 md:mx-0 sm:w-80 md:w-85 rounded-4xl absolute top-55 md:top-45 flex flex-col items-center px-4`}>
                <div className={`absolute bottom-52 h-13 w-36 mb-5 rounded-4xl text-white text-lg font-semibold flex items-center justify-center ${color2}`}>{age}</div>
                <h3 className="text-[#343434] text-[22px] font-bold mt-18 mb-[10px] text-center tracking-[-1px]">{heading}</h3>
                <p className="text-[#5F5F5F] text-lg  text-center">{description}</p>
            </div>

            <div className={`${color2} h-12 w-12 rounded-2xl cursor-pointer absolute top-114 md:top-105 flex items-center justify-center`}>
                <ArrowRight size={30} color="white"/>
            </div>
        </div>
    )
}