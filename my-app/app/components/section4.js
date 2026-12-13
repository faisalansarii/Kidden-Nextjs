'use client';

import { Dosis } from 'next/font/google';
import Card2 from "./card2.js"


const dosis = Dosis({
  subsets: ['latin'],
});

// Swap in your own content and images
const programs = [
  { title: "Story Corner", age: "Age 2-4", text: "Read-aloud sessions that build listening and new words.", img: "https://placehold.co/600x450/FCE3D6/343434?text=Stories", accent: "bg-[#EF6024]" },
  { title: "Little Scientists", age: "Age 4-6", text: "Simple experiments that get children asking why.", img: "https://placehold.co/600x450/DCEFFA/343434?text=Science", accent: "bg-[#2F7FB5]" },
  { title: "Music and Movement", age: "Age 3-5", text: "Songs, rhythm games and dancing to build coordination.", img: "https://placehold.co/600x450/EAF1C8/343434?text=Music", accent: "bg-[#6F8214]" },
  { title: "Garden Explorers", age: "Age 3-6", text: "Planting and watering to learn how things grow.", img: "https://placehold.co/600x450/F6E7B8/343434?text=Garden", accent: "bg-[#A66B00]" },
  { title: "Art Studio", age: "Age 2-5", text: "Paint, clay and collage with room to get messy.", img: "https://placehold.co/600x450/EBDDF5/343434?text=Art", accent: "bg-[#7A4FA3]" },
];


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