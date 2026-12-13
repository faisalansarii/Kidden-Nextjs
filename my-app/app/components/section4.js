import { Dosis } from 'next/font/google';
import Card2 from "./card2.js"


const dosis = Dosis({
  subsets: ['latin'],
});


export default function Section4() {


  return (
    <div className={`${dosis.className} w-full py-20 px-4 bg-white`}>
        <div className="w-fit grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-2 sm:gap-4 md:gap-14 xl:gap-16 md:mx-auto">
            <div className="w-full md:w-fit">
                <h4 className="text-[#EF6024] text-lg font-bold mb-[10px] text-[18px] w-full md:w-fit">Learning Is An Adventure!</h4>
                <h2 className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] w-full md:w-fit font-bold leading-[50px] xl:leading-[72px] mb-[25px] whitespace-nowrap">Guiding Little Feet<br/> on Big Journeys!</h2>
            </div>

            <div className="w-full md:w-fit">
                <p className="md:mt-6 text-[#5F5F5F] text-sm sm:text-md xl:text-xl mb-[30px] whitespace-nowrap w-full md:w-fit">Kindergarten is an early childhood educational environment where most <br/>young children engage in foundational learning experiences.</p>
                <button className="text-white font-semibold bg-[#EF6024] h-13 w-40 rounded-xl cursor-pointer">View All Programs</button>
            </div>

        </div>


        <div className="flex flex-wrap justify-center gap-6 mt-12">
            <Card2 img="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-4-410x490.jpg" age="Age 3-5 Years" heading="Knowlegde Nest" description="A kindergarten is an educational environment designed for young children, typically age..." color="bg-[#EF6024]" />
            <Card2 img="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-3-410x490.jpg" age="Age 4-6 Years" heading="Creative Kids" description="A kindergarten is an educational environment designed for young children, typically age..." color="bg-[#EF6024]" />
            <Card2 img="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-2-410x490.jpg" age="Age 2-4 Years" heading="Bright Minds" description="A kindergarten is an educational environment designed for young children, typically age..." color="bg-[#EF6024]" />
        </div>


    </div>
  );
}