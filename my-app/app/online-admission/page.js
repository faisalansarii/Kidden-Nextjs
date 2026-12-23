import { Dosis } from 'next/font/google';


const dosis = Dosis({
  subsets: ['latin'] ,
});


export default function page() {
    return (
        <div className={`${dosis.className} h-full w-full mb-20`}>

            <div className="bg-white h-screen w-screen fixed inset-0 z-9999 animate-[pageReveal_0.6s_ease-out_both]"></div>


            <div className={`relative h-100 w-full bg-cover bg-[url(https://wp.dynamiclayers.net/kidden/wp-content/themes/kidden/assets/img/page-banner.jpg)] py-15 flex items-center justify-center`}>
                <div className="z-50 flex flex-col items-center justify-center h-full w-full h-full">
                    <h4 className="bg-[#EF6024] text-white font-semibold mb-[10px] text-[10px] min-[440px]:text-[15px] px-2 min-[440px]:px-6 py-1 rounded-xl text-center">Online Admission!</h4>
                    <h2 className="text-[#343434] text-[25px] min-[440px]:text-[40px] sm:text-[50px] xl:text-[58px] font-bold leading-[40px] min-[440px]:leading-[50px] xl:leading-[62px] mb-[20px] whitespace-nowrap w-fit xl:w-full text-center">Kindergarten Admissions <br/>Open Now!</h2>
                    <p className="text-[#5F5F5F] text-[12px] min-[440px]:text-sm sm:text-md xl:text-lg font-semibold mb-[30px] lg:w-110 xl:w-full min-[440px]:whitespace-nowrap text-center px-2">kindergarten is an early childhood educational environment where young <br className="hidden min-[440px]:block"/>children, typically aged 4 to 6, engage in playful learning.</p>

                </div>

                <div className="absolute w-full h-18 bottom-0 z-50 bg-[url(https://wp.dynamiclayers.net/kidden/wp-content/themes/kidden/assets/img/page-banner-shape.png)]"></div>
            </div>



            <div className="">
                <div className="z-50 flex flex-col items-center justify-center h-full mt-20">
                    <h4 className="text-[#EF6024] font-bold text-[12px] min-[440px]:text-[18px] w-fit xl:w-full text-center">Learning Is An Adventure!</h4>
                    <h2 className="text-[#343434] text-[25px] min-[440px]:text-[40px] sm:text-[50px] font-bold leading-[50px] xl:leading-[72px] mb-[15px] whitespace-nowrap w-fit xl:w-full text-center">Apply For Admission!</h2>
                    <p className="text-[#5F5F5F] text-[12px] min-[440px]:text-sm sm:text-md xl:text-lg mb-[35px] lg:w-110 xl:w-full min-[440px]:whitespace-nowrap text-center px-2">Kindergarten is an early childhood educational environment where young <br className="hidden min-[440px]:block"/>children, typically aged 4 to 6, engage in playful learning.</p>


                    <div className="relative flex items-center justify-center w-full px-4">
                        <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/monkey.png" className="hidden min-[840px]:block h-60 absolute -left-45 top-0"></img>

                        <form className="h-140 md:h-[350px] w-full max-w-[612px] bg-white shadow-[0_0_5px_rgba(0,0,0,0.2)] rounded-md px-[30px] pt-[60px] pb-[36px] grid grid-cols-1 md:grid-cols-2 z-50">
                            <input className="bg-[#F0EFEC] w-full md:max-w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none md:mr-2" required placeholder="Child's Name"></input>
                            <input className="bg-[#F0EFEC] w-full md:max-w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none " required placeholder="Child's Age (Year)"></input>
                            <input className="bg-[#F0EFEC] w-full md:max-w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none md:mr-2" required placeholder="Father Name"></input>
                            <input className="bg-[#F0EFEC] w-full md:max-w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none " required placeholder="Mother Name"></input>
                            <input className="bg-[#F0EFEC] w-full md:max-w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none md:mr-2" required placeholder="Email"></input>
                            <input className="bg-[#F0EFEC] w-full md:max-w-[256px] h-14 text-[#343434] rounded-2xl px-6 outline-none " required placeholder="Phone"></input>

                            <button type="submit" className="md:col-span-2 justify-self-center cursor-pointer px-6 py-1 mt-5 bg-[#EF6024] rounded-2xl text-white text-[15px] font-semibold">Apply For Admission</button>
                        </form>

                        <img src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/giraffe.png" className="hidden min-[840px]:block h-90 absolute -right-35 bottom-0"></img>
                    </div>

                    
                </div>
            </div>

        </div>
    )
}