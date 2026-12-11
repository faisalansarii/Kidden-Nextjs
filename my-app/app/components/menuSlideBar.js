"use client"

export default function MenuSlideBar({isMenuOpen, setIsMenuOpen}) {

    return (
        <div className={`fixed top-0 right-0 w-70 sm:w-100 h-screen z-50 bg-white transition-all duration-300 ease-in-out rounded-l-[60px]
                            flex flex-col justify-center px-12
                            ${isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}>

            <button onClick={() => setIsMenuOpen(false)} className="absolute top-4 right-4">
                <span className="text-black text-[38px] cursor-pointer" >X</span>
            </button>

            <img src="https://wp.dynamiclayers.net/kidden/wp-content/themes/kidden/assets/img/logo.png" alt="Logo" className="w-30 h-14"/>

            <p className="text-[#5F5F5F] text-sm sm:text-md xl:text-xl font-semibold tracking-[-1px] pt-8 pb-10">Kindden is an early childhood education school where all children, typically aged 4 to 6, begin their learning journey.</p>

            <span className="text-[#F15F25] text-[18px] font-semibold w-fit xl:w-full tracking-[-1px]">Call For Support:</span>
            <span className="text-[#343434] text-[30px] font-bold tracking-[-2px] mb-[20px]">5267-214-392</span>

            <span className="text-[#F15F25] text-[18px] font-semibold w-fit xl:w-full tracking-[-1px]">You Can Find Us At:</span>
            <span className="text-[#343434] text-[20px] font-semibold tracking-[-1px] mb-[20px]">Halk Street New York, USA - 2386</span>  
            
            <span className="text-[#F15F25] text-[18px] font-semibold w-fit xl:w-full tracking-[-1px]">Email Now:</span>
            <span className="text-[#343434] text-[20px] font-semibold tracking-[-1px] mb-[20px]">info.kidden@mail.com</span>

        </div>
    )
}