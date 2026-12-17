import { Dosis } from 'next/font/google';
import { Star } from 'lucide-react';

const dosis = Dosis({
  subsets: ['latin'] ,
});


export default function Card3({bgImg , faceImg , name , designation}) {
    
    return(
        <div className={`${dosis.className} relative select-none`}>
            <img draggable={false} src={bgImg} className="h-115 w-95" />


            <div className="absolute z-50 top-6 px-10 py-4">

                <div className="flex items-center gap-5 w-fit">
                    <img draggable={false} src={faceImg} className="h-20 w-20 shrink-0 object-cover rounded-full select-none" />
                    <div>
                        <p className="font-bold text-[#343434] text-[22px] whitespace-nowrap">{name}</p>
                        <h4 className="text-[16px] text-[#F15F25] font-bold">{designation}</h4>
                    </div>
                </div>

                <p className="text-[20px] text-[#343434] font-[500] mt-3">love this kindergarten! The teachers are incredibly caring  and patient, creating a warm and welcoming environment for the children. The curriculum is well-rounded</p>

                <div className="flex items-center mt-5">
                    <Star className="w-4 h-4 text-[#FF9529] fill-[#FF9529]" />
                    <Star className="w-4 h-4 text-[#FF9529] fill-[#FF9529]" />
                    <Star className="w-4 h-4 text-[#FF9529] fill-[#FF9529]" />
                    <Star className="w-4 h-4 text-[#FF9529] fill-[#FF9529]" />
                    <Star className="w-4 h-4 text-[#FF9529] fill-[#FF9529]" />
                </div>

            </div>
        </div>
    )
}