import { Dosis } from 'next/font/google';


const dosis = Dosis({
  subsets: ['latin'] ,
});


export default function page() {
    return (
        <div className={`${dosis.className} h-full w-full mb-20`}>

            <div className={`relative h-100 w-full bg-cover bg-[url(https://wp.dynamiclayers.net/kidden/wp-content/themes/kidden/assets/img/page-banner.jpg)] py-15 flex items-center justify-center`}>
                <div className="z-50 flex flex-col items-center justify-center h-full w-full h-full">
                    <h4 className="bg-[#EF6024] text-white font-semibold mb-[10px] text-[15px] px-6 py-1 rounded-xl text-center">Online Admission!</h4>
                    <h2 className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[58px] font-bold leading-[50px] xl:leading-[62px] mb-[20px] whitespace-nowrap w-fit xl:w-full text-center">Kindergarten Admissions <br/>Open Now!</h2>
                    <p className="text-[#5F5F5F] text-sm sm:text-md xl:text-lg font-semibold mb-[30px] lg:w-110 xl:w-full whitespace-nowrap text-center">kindergarten is an early childhood educational environment where young <br/>children, typically aged 4 to 6, engage in playful learning.</p>

                </div>

                <div className="absolute w-full h-18 bottom-0 z-50 bg-[url(https://wp.dynamiclayers.net/kidden/wp-content/themes/kidden/assets/img/page-banner-shape.png)]"></div>
            </div>



            <div className="">
                <div className="z-50 flex flex-col items-center justify-center h-full mt-20">
                    <h4 className="text-[#EF6024] font-bold text-[18px] w-fit xl:w-full text-center">Learning Is An Adventure!</h4>
                    <h2 className="text-[#343434] text-[40px] sm:text-[50px] font-bold leading-[50px] xl:leading-[72px] mb-[15px] whitespace-nowrap w-fit xl:w-full text-center">Apply For Admission!</h2>
                    <p className="text-[#5F5F5F] text-sm sm:text-md xl:text-lg mb-[35px] lg:w-110 xl:w-full whitespace-nowrap text-center">Kindergarten is an early childhood educational environment where young <br/>children, typically aged 4 to 6, engage in playful learning.</p>


                    <div className="flex">
                        <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/monkey.png" className="h-70"></img>

                        <form className="h-[350px] w-[612px] bg-white shadow-[0_0_5px_rgba(0,0,0,0.2)] rounded-md px-[30px] pt-[60px] pb-[36px] grid grid-cols-2">
                            <input className="bg-[#F0EFEC] w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none" required placeholder="Child's Name"></input>
                            <input className="bg-[#F0EFEC] w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none" required placeholder="Child's Age (Year)"></input>
                            <input className="bg-[#F0EFEC] w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none" required placeholder="Father Name"></input>
                            <input className="bg-[#F0EFEC] w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none" required placeholder="Mother Name"></input>
                            <input className="bg-[#F0EFEC] w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none" required placeholder="Email"></input>
                            <input className="bg-[#F0EFEC] w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none" required placeholder="Phone"></input>

                            <button type="submit" className="col-span-2 justify-self-center cursor-pointer px-6 py-1 mt-5 bg-[#EF6024] rounded-2xl text-white text-[15px] font-semibold">Apply For Admission</button>
                        </form>

                        <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/giraffe.png" className="h-90"></img>
                    </div>

                    
                </div>
            </div>

        </div>
    )
}