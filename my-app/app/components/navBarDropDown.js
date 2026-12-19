export default function NavBarDropDown() {
    return (
        <div className={`hidden lg:flex flex-row gap-7 text-lg font-semibold px-20 h-full items-center`}>

            <div className="relative group/title">

                <a className="cursor-pointer hover:text-[#EF6024] duration-300">Home</a>

                <div className="absolute -left-10 h-full pt-9 group-hover/title:animate-[dropDown_0.4s_ease-out_forwards] animate-[dropUp_0.4s_ease-out_forwards]">
                    <div className="bg-white text-[#5F5F5F] text-[18px] w-60 shadow-lg rounded-2xl px-8 py-4">
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Home Kindergarten</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Home Preschool</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Home Nursery</a>
                    </div>
                </div>

            </div>


            <div className="relative group/title">

                <a className="cursor-pointer hover:text-[#EF6024] duration-300">Pages</a>

                <div className="absolute -left-10 h-full pt-9 group-hover/title:animate-[dropDown_0.4s_ease-out_forwards] animate-[dropUp_0.4s_ease-out_forwards]">
                    <div className="bg-white text-[#5F5F5F] text-[18px] w-60 shadow-lg rounded-2xl px-8 py-4">
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>About Us</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Online Admission</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Gallery</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Our Teachers</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Teacher Details</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Services</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Service Details</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Testimonials</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Help And Faqs</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>404 Error</a>
                    </div>
                </div>

            </div>


            <div className="relative group/title">

                <a className="cursor-pointer hover:text-[#EF6024] duration-300">Programs</a>

                <div className="absolute -left-10 h-full pt-9 group-hover/title:animate-[dropDown_0.4s_ease-out_forwards] animate-[dropUp_0.4s_ease-out_forwards]">
                    <div className="bg-white text-[#5F5F5F] text-[18px] w-60 shadow-lg rounded-2xl px-8 py-4">
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Programs</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Program Details</a>
                    </div>
                </div>

            </div>


            <div className="relative group/title">

                <a className="cursor-pointer hover:text-[#EF6024] duration-300">Events</a>

                <div className="absolute -left-10 h-full pt-9 group-hover/title:animate-[dropDown_0.4s_ease-out_forwards] animate-[dropUp_0.4s_ease-out_forwards]">
                    <div className="bg-white text-[#5F5F5F] text-[18px] w-60 shadow-lg rounded-2xl px-8 py-4">
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Ongoing Events</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Event Details</a>
                    </div>
                </div>

            </div>


            <div className="relative group/title">

                <a className="cursor-pointer hover:text-[#EF6024] duration-300">Blog</a>

                <div className="absolute -left-10 h-full pt-9 group-hover/title:animate-[dropDown_0.4s_ease-out_forwards] animate-[dropUp_0.4s_ease-out_forwards]">
                    <div className="bg-white text-[#5F5F5F] text-[18px] w-60 shadow-lg rounded-2xl px-8 py-4">
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Blog Grid</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Blog Classic</a>
                        <a href="#" className="w-fit block py-2 hover:text-[#EF6024] transition-all duration-300 group flex items-center gap-1"><span className="inline-block overflow-hidden w-0 transition-all duration-300 group-hover:w-3">—</span>Blog Details</a>
                    </div>
                </div>

            </div>


            <div className="relative group/title">

                <a className="cursor-pointer hover:text-[#EF6024] duration-300">Contact</a>

            </div>
            
        </div>
    )
}