import { ArrowRight } from 'lucide-react';
import { Dosis } from 'next/font/google';


const dosis = Dosis({
  subsets: ['latin'] ,
});


export default function Card1({"data-reveal" : dataReveal , "data-delay" : dataDelay , img , shape , heading , description , color}) {
    return (
        <div data-reveal={dataReveal} data-delay={dataDelay} className={`${dosis.className} h-140 sm:h-135 md:h-125 flex items-center flex-col relative mt-6 mx-4 md:mx-0`}>
            <img className="h-80 md:h-62 w-160 md:w-90 rounded-2xl object-cover" src={img} />

            <div className="bg-[url(https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/service-bg.png)] h-80 sm:h-72 md:h-85 xl:h-80 mx-10 md:mx-0 sm:w-130 md:w-70 xl:w-80 rounded-2xl absolute top-55 md:top-35 flex flex-col items-center px-4">
                <div className={`h-24 w-24 mb-5 bg-cover bg-no-repeat ${shape}`}></div>
                <h3 className="text-[#343434] text-[26px] font-bold mb-[10px] text-center tracking-[-1px] px-5">{heading}</h3>
                <p className="text-[#5F5F5F] text-lg  text-center">{description}</p>
            </div>

            <a href="#" className={`${color} h-12 w-12 rounded-2xl cursor-pointer absolute top-129 sm:top-120 md:top-114 xl:top-108 flex items-center justify-center`}>
                <ArrowRight size={30} color="white"/>
            </a>
        </div>
    )
}