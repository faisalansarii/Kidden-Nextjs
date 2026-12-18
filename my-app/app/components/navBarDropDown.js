export default function NavBarDropDown() {
    return (
        <div className={`hidden lg:flex flex-row gap-7 text-lg font-semibold px-20 h-full items-center`}>

            <div className="relative group/home">

                <a className="cursor-pointer hover:text-[#EF6024] duration-300">Home</a>

                <div className="absolute -left-10 h-full pt-9 hidden group-hover/home:block animate-[dropDown_0.4s_ease-out_both]">
                    <div className="bg-white text-[#5F5F5F] text-[18px] w-60 shadow-lg rounded-2xl px-8 py-4">
                        <a href="#" className="block py-2 hover:text-[#EF6024] transition-all duration-300"><span>-</span> Home Kindergarten</a>
                        <a href="#" className="block py-2 hover:text-[#EF6024] transition-all duration-300"><span>-</span> Home Preschool</a>
                        <a href="#" className="block py-2 hover:text-[#EF6024] transition-all duration-300"><span>-</span> Home Nursery</a>
                    </div>
                </div>

            </div>



            <a className="cursor-pointer hover:text-[#EF6024] duration-300">Pages</a>
            <a className="cursor-pointer hover:text-[#EF6024] duration-300">Programs</a>
            <a className="cursor-pointer hover:text-[#EF6024] duration-300">Events</a>
            <a className="cursor-pointer hover:text-[#EF6024] duration-300">Blog</a>
            <a className="cursor-pointer hover:text-[#EF6024] duration-300">Contact</a>
        </div>
    )
}