import { Dosis } from 'next/font/google';

import Card1 from "./card1.js"

const dosis = Dosis({
  subsets: ['latin'] ,
});

export default function Section2() {

    return (
            <div className={`${dosis.className} relative flex flex-col w-full h-550 sm:h-530 md:h-370 lg:h-250 flex items-center pt-20 bg-[#F0EFEB] overflow-x-hidden`}>
                <img className="hidden md:block absolute top-12 right-0 h-50" src="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/monkey.png" />
                <h4 data-reveal="slideUp" className="text-[#EF6024] text-lg font-bold mb-[10px] text-[18px]">Learning Is An Adventure!</h4>
                <h2 data-reveal="slideUp" className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] font-bold leading-[50px] xl:leading-[72px] mb-[25px] whitespace-nowrap text-center">Enrol Your Child In<br/>A Session Now!</h2>
                <p data-reveal="slideUp" className="text-[#5F5F5F] text-sm sm:text-md xl:text-xl px-2 sm:px-0 mb-[30px] text-center">Kindergarten is an early childhood educational environment where most <br className="hidden min-[420px]:block" />young children engage in foundational learning experiences.</p>


                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 xl:gap-6 mt-10">
                        <Card1 data-reveal="cardSlideUp" img="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-1.jpg" shape="bg-[url(https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/icon-shape-1.png)]" heading="Introducing Basic Academics" description="Kindergarten is an early childhood educational environment where most young children engage." color="bg-[#EF6024]" />
                        <Card1 data-reveal="cardSlideUp" data-delay="500ms" img="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-2.jpg" shape="bg-[url(https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/icon-shape-2.png)]" heading="Creativity and Imagination" description="Kindergarten is an early childhood educational environment where most young children engage." color="bg-[#A2D1ED]" />
                        <Card1 data-reveal="cardSlideUp" data-delay="1000ms" img="https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-3.jpg" shape="bg-[url(https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/icon-shape-3.png)]" heading="Problem solving development" description="Kindergarten is an early childhood educational environment where most young children engage." color="bg-[#A5BD27]" />
                    </div>

            </div>
    )
}