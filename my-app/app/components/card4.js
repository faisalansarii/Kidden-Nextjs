import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Card4({dataReveal , dataDelay , img , name , designation}) {

    const bgImg = "bg-[url('https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/service-bg.png')]";


    return (
        <div data-reveal={dataReveal} data-delay={dataDelay} className="group h-100 w-68 rounded-3xl relative overflow-hidden">
            <img className="h-80 w-full rounded-3xl group-hover:scale-105 transition-all duration-400 ease-out" src={img} />
                                    
            <div className={`${bgImg} z-50 h-32 w-68 bg-cover bg-no-repeat absolute bottom-0 rounded-b-3xl flex flex-col items-center justify-center pt-5`}>
                <h3 className="text-[#343434] text-[22px] font-bold text-center tracking-tight">{name}</h3>
                <h4 className="text-[#F15F25] text-[16px] font-semibold text-center tracking-tight">{designation}</h4>
            </div>

            <span className="absolute top-0 left-0 bg-[#A5BE25] h-40 w-40 rounded-full -translate-x-full -translate-y-full group-hover:-translate-x-18 group-hover:-translate-y-18 transition-all duration-1000"></span>
            <span className="absolute top-0 left-0 bg-[#F9B001] h-40 w-40 rounded-full translate-x-[calc(100%+110px)] translate-y-[calc(100%+110px)] group-hover:translate-x-45 group-hover:translate-y-55 transition-all duration-1000"></span>

            <div className="absolute right-3 top-5 h-40 flex flex-col gap-2">
                <a href="#" className="translate-x-[calc(100%+12px)] opacity-0 py-[10px] px-3 rounded-xl bg-[#EF6024] group-hover:opacity-100 group-hover:translate-x-0 transition-[transform , opacity] duration-400 delay-0 text-white text-center hover:bg-[#F9B001] hover:transition-colors hover:duration-500 hover:delay-0"><FaFacebookF /></a>
                <a href="#" className="translate-x-[calc(100%+12px)] opacity-0 py-[10px] px-3 rounded-xl bg-[#EF6024] group-hover:opacity-100 group-hover:translate-x-0 transition-[transform , opacity] duration-400 delay-100 text-white text-center hover:bg-[#F9B001] hover:transition-colors hover:duration-500 hover:delay-0"><FaXTwitter /></a>
                <a href="#" className="translate-x-[calc(100%+12px)] opacity-0 py-[10px] px-3 rounded-xl bg-[#EF6024] group-hover:opacity-100 group-hover:translate-x-0 transition-[transform , opacity] duration-400 delay-200 text-white text-center hover:bg-[#F9B001] hover:transition-colors hover:duration-500 hover:delay-0"><FaInstagram /></a>
                <a href="#" className="translate-x-[calc(100%+12px)] opacity-0 py-[10px] px-3 rounded-xl bg-[#EF6024] group-hover:opacity-100 group-hover:translate-x-0 transition-[transform , opacity] duration-400 delay-300 text-white text-center hover:bg-[#F9B001] hover:transition-colors hover:duration-500 hover:delay-0"><FaTiktok /></a>
            </div>
        </div>
    )
}