import { Dosis } from 'next/font/google';


const dosis = Dosis({
  subsets: ['latin'] ,
});

const bgImg = "bg-[url('https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/service-bg.png')]";

export default function Section7() {

    return (
        <div className={`${dosis.className} bg-[#F0EFEB] w-full h-540 sm:h-320 md:h-340 lg:h-250 flex justify-center items-center py-20`}>

            <div className="flex flex-col mb-20 w-full h-full flex items-center pt-20 bg-[#F0EFEB]">
                <h4 className="text-[#EF6024] text-lg font-bold mb-[10px] text-[18px]">Learning Is An Adventure!</h4>
                <h2 className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] font-bold leading-[50px] xl:leading-[72px] mb-[25px] whitespace-nowrap text-center">Enrol Your Child In<br/>A Session Now!</h2>
                <p className="text-[#5F5F5F] text-sm sm:text-md xl:text-xl mb-[30px] whitespace-nowrap text-center">Kindergarten is an early childhood educational environment where most <br/>young children engage in foundational learning experiences.</p>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

                    <div className="h-100 w-68 rounded-3xl relative overflow-hidden">
                        <img className="h-80 w-full rounded-3xl hover:scale-105 transition-all duration-300 ease-out" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-1.jpg" />
                            
                        <div className={`${bgImg} h-32 w-68 bg-cover bg-no-repeat absolute bottom-0 rounded-b-3xl flex flex-col items-center justify-center pt-5`}>
                            <h3 className="text-[#343434] text-[22px] font-bold text-center tracking-tight">Stephen Miller</h3>
                            <h4 className="text-[#F15F25] text-[16px] font-semibold text-center tracking-tight">Literacy Teacher</h4>
                        </div>
                    </div>

                    <div className="h-100 w-68 rounded-3xl relative overflow-hidden">
                        <img className="h-80 w-full rounded-3xl hover:scale-105 transition-all duration-300 ease-out" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-3.jpg" />
                            
                        <div className={`${bgImg} h-32 w-68 bg-cover bg-no-repeat absolute bottom-0 rounded-b-3xl flex flex-col items-center justify-center pt-5`}>
                            <h3 className="text-[#343434] text-[22px] font-bold text-center tracking-tight">Abraham McGraw</h3>
                            <h4 className="text-[#F15F25] text-[16px] font-semibold text-center tracking-tight">Preschoold Teacher</h4>
                        </div>
                    </div>

                    <div className="h-100 w-68 rounded-3xl relative overflow-hidden">
                        <img className="h-80 w-full rounded-3xl hover:scale-105 transition-all duration-300 ease-out" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-2.jpg" />
                            
                        <div className={`${bgImg} h-32 w-68 bg-cover bg-no-repeat absolute bottom-0 rounded-b-3xl flex flex-col items-center justify-center pt-5`}>
                            <h3 className="text-[#343434] text-[22px] font-bold text-center tracking-tight">Fiorella Ibáñez</h3>
                            <h4 className="text-[#F15F25] text-[16px] font-semibold text-center tracking-tight">Music Teacher</h4>
                        </div>
                    </div>

                    <div className="h-100 w-68 rounded-3xl relative overflow-hidden">
                        <img className="h-80 w-full rounded-3xl hover:scale-105 transition-all duration-300 ease-out" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-4.jpg" />
                            
                        <div className={`${bgImg} h-32 w-68 bg-cover bg-no-repeat absolute bottom-0 rounded-b-3xl flex flex-col items-center justify-center pt-5`}>
                            <h3 className="text-[#343434] text-[22px] font-bold text-center tracking-tight">Scott Gonzalez</h3>
                            <h4 className="text-[#F15F25] text-[16px] font-semibold text-center tracking-tight">Learning Teacher</h4>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    )
}