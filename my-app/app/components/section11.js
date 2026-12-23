import { Dosis } from 'next/font/google';
import { Send, SendHorizontal } from 'lucide-react';

const dosis = Dosis({
  subsets: ['latin'] ,
});


export default function Section11() {

    return (
        <div className={`${dosis.className} w-full border-t border-t-black/15 py-15 px-6`}>

            
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[0.8fr_0.6fr_0.7fr_0.8fr] gap-10 justify-items-center items-start pl-10 sm:pl-0">

                
                <div className="h-60 w-65">
                    <img src="https://wp.dynamiclayers.net/kidden/wp-content/themes/kidden/assets/img/logo.png" alt="Logo" className="w-40 h-18"/>
                    <p className="text-[18px] text-[#5F5F5F] mt-8">Kindden is an early childhood education school where all children, typically aged 4 to 6, begin their learning journey.</p>
                </div>


                <div className="w-65 h-80">
                    <h2 className="text-[22px] text-[#343434] font-bold">Information</h2>

                    <div className="h-1 w-4 bg-[#F15F25] rounded-2xl">
                        <div className="ml-5 h-1 w-9 bg-[#F15F25] rounded-2xl"></div>
                    </div>

                    <ul className="list-disc list-inside  marker:text-[#F15F25] space-y-5 text-[18px] text-[#5F5F5F] mt-8">
                        <li>Kindergarten</li>
                        <li>Our Teachers</li>
                        <li>Blog Page</li>
                        <li>Help And Faqs</li>
                        <li>Contact</li>
                    </ul>

                </div>


                <div className="flex flex-col h-80 w-65">
                    <h2 className="text-[22px] text-[#343434] font-bold">Contact Us</h2>

                    <div className="h-1 w-4 bg-[#F15F25] rounded-2xl">
                        <div className="ml-5 h-1 w-9 bg-[#F15F25] rounded-2xl"></div>
                    </div>


                    <span className="text-[#F15F25] text-[18px] font-semibold w-fit xl:w-full mt-8">Address:</span>
                    <span className="text-[#5F5F5F] text-[18px] mb-[15px]">Germany — 785 15h Street, Office 478 Berlin, De 81566</span>

                    <span className="text-[#F15F25] text-[18px] font-semibold w-fit xl:w-full">Phone:</span>
                    <span className="text-[#5F5F5F] text-[18px] mb-[15px]">(704) 555-0127</span>  
                    
                    <span className="text-[#F15F25] text-[18px] font-semibold w-fit xl:w-full">Mail Us:</span>
                    <span className="text-[#5F5F5F] text-[18px] mb-[15px]">kidden@example.com</span>

                </div>


                <div className="h-80 w-70">
                    <h2 className="text-[22px] text-[#343434] font-bold">Newsletter Signup</h2>

                    <div className="h-1 w-4 bg-[#F15F25] rounded-2xl">
                        <div className="ml-5 h-1 w-9 bg-[#F15F25] rounded-2xl"></div>
                    </div>


                    <div className="relative mt-8">
                        <input className="bg-[#F0EFEC] h-15 w-68 rounded-2xl px-6" placeholder="Your email address"></input>
                        <button className="absolute top-2 right-4 flex items-center justify-center bg-[#F15F25] h-12 w-16 text-white rounded-2xl cursor-pointer">
                            <Send size="30" /> 
                        </button>
                    </div>
                    
                    <p className="text-[18px] text-[#5F5F5F] mt-5">Get the latest updates and offers for business services yearly.</p>

                </div>
            </div>


        </div>
    )
}