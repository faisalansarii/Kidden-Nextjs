"use client"

import { Dosis } from 'next/font/google';
import Card2 from "./card2.js"
import { useState , useEffect , useRef } from 'react';
import { ArrowRight , ArrowLeft } from 'lucide-react';


const dosis = Dosis({
  subsets: ['latin'],
});


const cardContent = [
    {
        img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-4-410x490.jpg" ,
        age : "Age 3-5 Years" ,
        heading : "Knowledge Nest" ,
        description : "A kindergarten is an educational environment designed for young children, typically age..." ,
        color1 : "bg-[#FFE8B6]" ,
        color2 : "bg-[#EF6024]"
    } ,
    {
        img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-3-410x490.jpg" ,
        age : "Age 4-6 Years" ,
        heading : "Creative Kids" ,
        description : "A kindergarten is an educational environment designed for young children, typically age..." ,
        color1 : "bg-[#FFE8B6]" ,
        color2 : "bg-[#EF6024]"
    } ,
        {
        img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-2-410x490.jpg" ,
        age : "Age 2-4 Years" ,
        heading : "Bright Minds" ,
        description : "A kindergarten is an educational environment designed for young children, typically age..." ,
        color1 : "bg-[#FFE8B6]" ,
        color2 : "bg-[#EF6024]"
    } ,
    {
        img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-8-768x480.jpg" ,
        age : "Age 2-4 Years" ,
        heading : "Physical Development" ,
        description : "A kindergarten is an educational environment designed for young children, typically age..." ,
        color1 : "bg-[#E0F2C0]" ,
        color2 : "bg-[#A5BE25]"
    } ,
    {
        img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-7-768x480.jpg" ,
        age : "Age 3-5 Years" ,
        heading : "Speech Correction" ,
        description : "A kindergarten is an educational environment designed for young children, typically age..." ,
        color1 : "bg-[#FFE8B6]" ,
        color2 : "bg-[#F9B001]"
    } ,
    {
        img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-6-380x250.jpg" ,
        age : "Age 4-6 Years" ,
        heading : "Drawing and Color1s" ,
        description : "A kindergarten is an educational environment designed for young children, typically age..." ,
        color1 : "bg-[#CCECFF]" ,
        color2 : "bg-[#A3D2EE]"
    } ,
    {
        img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-5-410x490.jpg" ,
        age : "Age 2-4 Years" ,
        heading : "Discipline Program" ,
        description : "A kindergarten is an educational environment designed for young children, typically age..." ,
        color1 : "bg-[#FFE8B6]" ,
        color2 : "bg-[#EF6024]"
    } ,
    {
        img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/post-4-410x490.jpg" ,
        age : "Age 3-5 Years" ,
        heading : "Juinior Nursery" ,
        description : "A kindergarten is an educational environment designed for young children, typically age..." ,
        color1 : "bg-[#E0F2C0]" ,
        color2 : "bg-[#A5BE25]"
    } ,
];



export default function Section4() {

    const startX = useRef(0);
    const dragX = useRef(0);
    const isDragging = useRef(false);
    const trackRef = useRef(null);
    const currentTranslate = useRef(0);


    const[currentIndex , setCurrentIndex] = useState(2);
    const[timerKey, setTimerKey] = useState(0);
    const[isAnimating , setIsAnimating] = useState(false);
    const[disableTransition , setDisableTransition] = useState(false);

    const nextSlide = () => {

        if(isAnimating) return;

        setIsAnimating(true);
        setCurrentIndex((prev) => (prev + (window.innerWidth < 768 ? 1 : 2)));
        setTimerKey((prev) => prev+1)
        setTimeout(() => {
            setIsAnimating(false);
        }, 2500);
    }

    const prevSlide = () => {

        if(isAnimating) return;

        setIsAnimating(true);
        setCurrentIndex((prev) => (prev - (window.innerWidth < 768 ? 1 : 2)));
        setTimerKey((prev) => prev+1)
        setTimeout(() => {
            setIsAnimating(false);
        }, 2500);
    }



    const handleDragStart = (e) => {
        if (isAnimating) return;
        if (e.target.closest("button, a")) return;

        isDragging.current = true;
        startX.current = e.clientX;
        dragX.current = 0;

        currentTranslate.current = currentIndex * 424;

        trackRef.current.style.transition = "none";
    };

    const handleDragMove = (e) => {
        if (!isDragging.current) return;

        const distance = e.clientX - startX.current;

        const step = window.innerWidth < 768 ? 1 : 2;
        const maxDrag = (step+1) * 424;

        const limitedDistance = Math.max(
            -maxDrag,
            Math.min(maxDrag, distance)
        );

        dragX.current = limitedDistance;

        trackRef.current.style.transform =
            `translateX(-${currentTranslate.current - limitedDistance}px)`;
    };

    const handleDragEnd = () => {
        if (!isDragging.current) return;

        isDragging.current = false;

        const distance = dragX.current;
        const step = window.innerWidth < 768 ? 1 : 2;

        dragX.current = 0;

    if (Math.abs(distance) > 80) {
        trackRef.current.style.transition = "transform 2500ms ease-in-out";

        if (distance < 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    } 
    else {
            trackRef.current.style.transition =
                "transform 2500ms ease-in-out";

            trackRef.current.style.transform =
                `translateX(-${currentIndex * 424}px)`;
        }
    };



    useEffect(() => {
        const timer = setInterval(() => {

            setIsAnimating(true);
            setCurrentIndex((prev) => (prev + (window.innerWidth < 768 ? 1 : 2)));

            setTimeout(() => {
                setIsAnimating(false);
            }, 2500);

        } , 6000);



        return () => {
            clearTimeout(timer);
        }
    } , [timerKey]);


    useEffect(() => {
        if(currentIndex === 10 || currentIndex === 0) {
            
            const timer = setTimeout(() => {

                trackRef.current.style.transition = "none";
                setDisableTransition(true);

                setCurrentIndex(currentIndex === 10 ? 2 : 8);

                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        trackRef.current.style.transition = "transform 2500ms ease-in-out";
                        setDisableTransition(false);
                    })
                })
            } , 2500);
            
            return () => {
                clearInterval(timer);
            }
        }

    } , [currentIndex]);



  return (
    <div className={`${dosis.className} flex flex-col items-center justify-center w-full py-20 px-4 bg-white overflow-x-hidden`}>
        <div data-reveal="slideUp" className="w-fit grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-2 sm:gap-4 md:gap-14 xl:gap-16 md:mx-auto">
            <div className="w-full md:w-fit">
                <h4 className="text-[#EF6024] text-lg font-bold mb-[10px] text-[18px] w-full md:w-fit">Learning Is An Adventure!</h4>
                <h2 className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] w-full md:w-fit font-bold leading-[50px] xl:leading-[72px] mb-[25px] whitespace-nowrap">Guiding Little Feet<br/> on Big Journeys!</h2>
            </div>

            <div className="w-full md:w-fit">
                <p className="md:mt-6 text-[#5F5F5F] text-sm sm:text-md xl:text-xl mb-[30px] w-full md:w-fit">Kindergarten is an early childhood educational environment where most <br className="hidden min-[420px]:block" />young children engage in foundational learning experiences.</p>
                
                <a href="#"
                  className="group relative overflow-hidden flex 
                  h-13 w-42 items-center justify-center rounded-xl
                  bg-[#EF6024] text-[15px] font-bold text-white shadow-[inset_0_-3px_0_0_#F9B001]">

                    <span className="relative z-10">View All Programs</span>

                    <div className="flex absolute -inset-x-4 inset-y-0">
                        <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-0 group-hover:-translate-y-4"></span>
                        <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-100 group-hover:-translate-y-4"></span>
                        <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-200 group-hover:-translate-y-4"></span>
                        <span className="h-17 bg-[#F9B001] flex-1 rounded-t-2xl translate-y-13 transition-transform duration-400 delay-300 group-hover:-translate-y-4"></span>
                    </div>
                </a>
            </div>

        </div>


        <div className="relative overflow-hidden mt-12 h-140 w-107 md:w-215 xl:w-320 px-4 select-none"
                onPointerDown={handleDragStart}
                onPointerMove={handleDragMove}
                onPointerUp={handleDragEnd}
                onPointerLeave={handleDragEnd}>

            <div ref={trackRef} className={`flex gap-6 ${disableTransition ? "" : "transition-transform duration-2500 ease-in-out"}`}
                    style={{
                        transform: `translateX(-${currentIndex * 424}px)`
                    }}>
                {[...cardContent.slice(-2) , ...cardContent , ...cardContent.slice(0 , 3)].map((card, index) => (
                    <div key={index} className="w-[400px] h-[530px] md:h-[500px] shrink-0">
                        <Card2
                            img={card.img}
                            age={card.age}
                            heading={card.heading}
                            description={card.description}
                            color1={card.color1}
                            color2={card.color2} />
                    </div>
                ))}
            </div>

            <button disabled={isAnimating} onClick={prevSlide} className={`absolute left-0 top-60 h-12 w-12 rounded-2xl cursor-pointer flex items-center justify-center bg-white duration-400 hover:bg-[#F9B001] text-black hover:text-white`}>
                <ArrowLeft size={30} className=""/>
            </button>
            
            <button disabled={isAnimating} onClick={nextSlide} className={`absolute right-0 top-60 h-12 w-12 rounded-2xl cursor-pointer flex items-center justify-center bg-white duration-400 hover:bg-[#F9B001] text-black hover:text-white`}>
                <ArrowRight size={30} className=""/>
            </button>


            <div className="hidden md:flex justify-center gap-2 mt-10">
                {cardContent.map((card , index) => {
                    if(index%2 == 0) {
                        return (
                            <button
                                key={index}
                                onClick={() => {
                                    if(isAnimating) return;

                                    setIsAnimating(true);
                                    setCurrentIndex(index + 2);
                                    setTimerKey((prev) => prev + 1);

                                    setTimeout(() => {
                                        setIsAnimating(false);
                                    }, 2500);
                                }}
                                disabled={isAnimating}
                                className={`h-2 w-2 rounded-full cursor-pointer transition-all duration-500 
                                            ${(currentIndex - 2 + 8) % 8 === index
                                                ? "bg-[#EF6024] shadow-[0_0_0px_4px_rgba(239,96,36,0.45)]"
                                                : "bg-gray-300"
                                            }`}>

                            </button>
                        )
                    }
                })}
            </div>

        </div>


    </div>
  );
}