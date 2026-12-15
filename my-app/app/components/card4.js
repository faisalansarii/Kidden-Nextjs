import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Card4({img , name , designation}) {

    const bgImg = "bg-[url('https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/service-bg.png')]";


    return (
        <div className="group h-100 w-68 rounded-3xl relative overflow-hidden">
            <img className="h-80 w-full rounded-3xl group-hover:scale-105 transition-all duration-400 ease-out" src={img} />
                                    
            <div className={`${bgImg} h-32 w-68 bg-cover bg-no-repeat absolute bottom-0 rounded-b-3xl flex flex-col items-center justify-center pt-5`}>
                <h3 className="text-[#343434] text-[22px] font-bold text-center tracking-tight">{name}</h3>
                <h4 className="text-[#F15F25] text-[16px] font-semibold text-center tracking-tight">{designation}</h4>
            </div>

            <div className="absolute right-3 top-5 h-40 flex flex-col gap-2">
                <a href="#" className="translate-x-[calc(100%+12px)] opacity-0 py-[10px] px-3 rounded-xl bg-[#EF6024] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400 delay-0 text-white text-center"><FaFacebookF /></a>
                <a href="#" className="translate-x-[calc(100%+12px)] opacity-0 py-[10px] px-3 rounded-xl bg-[#EF6024] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400 delay-100 text-white text-center"><FaXTwitter /></a>
                <a href="#" className="translate-x-[calc(100%+12px)] opacity-0 py-[10px] px-3 rounded-xl bg-[#EF6024] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400 delay-200 text-white text-center"><FaInstagram /></a>
                <a href="#" className="translate-x-[calc(100%+12px)] opacity-0 py-[10px] px-3 rounded-xl bg-[#EF6024] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400 delay-300 text-white text-center"><FaTiktok /></a>
            </div>
        </div>
    )
}