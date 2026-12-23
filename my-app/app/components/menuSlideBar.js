"use client"

import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function MenuSlideBar({isMenuOpen, setIsMenuOpen}) {

    return (
        <div className={`fixed top-0 right-0 w-70 sm:w-100 h-screen z-50 bg-white transition-all duration-300 ease-in-out rounded-l-[60px]
                            flex flex-col justify-center px-12
                            ${isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}>

            <button onClick={() => setIsMenuOpen(false)} className="absolute top-4 right-4">
                <span className="text-black text-[38px] cursor-pointer" >X</span>
            </button>

            <img src="https://wp.dynamiclayers.net/kidden/wp-content/themes/kidden/assets/img/logo.png" alt="Logo" className="w-30 h-14"/>

            <p className="text-[#5F5F5F] text-sm sm:text-md xl:text-xl pt-8 pb-10">Kindden is an early childhood education school where all children, typically aged 4 to 6, begin their learning journey.</p>

            <span className="text-[#F15F25] text-[18px] font-semibold w-fit xl:w-full">Call For Support:</span>
            <span className="text-[#343434] text-[30px] font-bold mb-[20px]">5267-214-392</span>

            <span className="text-[#F15F25] text-[18px] font-semibold w-fit xl:w-full">You Can Find Us At:</span>
            <span className="text-[#343434] text-[20px] mb-[20px]">Halk Street New York, USA - 2386</span>  
            
            <span className="text-[#F15F25] text-[18px] font-semibold w-fit xl:w-full">Email Now:</span>
            <span className="text-[#343434] text-[20px] mb-[20px]">info.kidden@mail.com</span>

            <div className="h-10 flex gap-2 mt-2">
                <a href="#" className="py-[12px] px-3 rounded-xl bg-[#F0EFEB] text-[#343434] text-center hover:bg-[#F9B001] hover:text-white transition-all duration-500"><FaFacebookF /></a>
                <a href="#" className="py-[12px] px-3 rounded-xl bg-[#F0EFEB] text-[#343434] text-center hover:bg-[#F9B001] hover:text-white transition-all duration-500"><FaXTwitter /></a>
                <a href="#" className="py-[12px] px-3 rounded-xl bg-[#F0EFEB] text-[#343434] text-center hover:bg-[#F9B001] hover:text-white transition-all duration-500"><FaInstagram /></a>
                <a href="#" className="py-[12px] px-3 rounded-xl bg-[#F0EFEB] text-[#343434] text-center hover:bg-[#F9B001] hover:text-white transition-all duration-500"><FaTiktok /></a>
            </div>

        </div>
    )
}