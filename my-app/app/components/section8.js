"use client"

import { useState , useEffect , useRef } from 'react';
import { Dosis } from 'next/font/google';
import { ArrowRight , ArrowLeft } from 'lucide-react';

import Card3 from "./card3.js"



const dosis = Dosis({
  subsets: ['latin'] ,
});


const cardContent = [
    {
        bgImg : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/testimonial-shape-red.png" ,
        faceImg : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-1.jpg" ,
        name : "Stephen Miller" ,
        designation : "Engineer"
    } ,
    {
        bgImg : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/testimonial-shape-blue.png" ,
        faceImg : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-2.jpg" ,
        name : "Fiorella Ibáñez" ,
        designation : "Pharmacist"
    } ,
    {
        bgImg : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/testimonial-shape-green.png" ,
        faceImg : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-3.jpg" ,
        name : "Abraham McGraw" ,
        designation : "Journalist"
    } ,
    {
        bgImg : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/testimonial-shape-yellow.png" ,
        faceImg : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-4.jpg" ,
        name : "Scott Gonzalez" ,
        designation : "Businessman"
    } ,
]


export default function Section8() {

    const startX = useRef(0);
    const dragX = useRef(0);
    const isDragging = useRef(false);
    const trackRef = useRef(null);
    const currentTranslate = useRef(0);


    const[currentIndex , setCurrentIndex] = useState(3);
    const[timerKey , setTimerKey] = useState(0);
    const[isAnimating , setIsAnimating] = useState(false);
    const[disableTransition, setDisableTransition] = useState(false);

    const nextSlide = () => {

        if(isAnimating) return;

        setIsAnimating(true);
        setCurrentIndex((prev) => (prev + 1));
        setTimerKey((prev) => prev + 1);

        setTimeout(() => {
            setIsAnimating(false);
        } , 2500);
    }

    const prevSlide = () => {

        if(isAnimating) return;

        setIsAnimating(true);
        setCurrentIndex((prev) => (prev - 1));
        setTimerKey((prev) => prev + 1);

        setTimeout(() => {
            setIsAnimating(false);
        } , 2500);
    }



        const handleDragStart = (e) => {
        if (isAnimating) return;
        if (e.target.closest("button, a")) return;

        isDragging.current = true;
        startX.current = e.clientX;
        dragX.current = 0;

        currentTranslate.current = currentIndex * 404;

        trackRef.current.style.transition = "none";
    };

    const handleDragMove = (e) => {
        if (!isDragging.current) return;

        const distance = e.clientX - startX.current;

        const maxDrag = 3 * 404;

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
        trackRef.current.style.transition = "transform 2000ms ease-in-out";

        if (distance < 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    } 
    else {
            trackRef.current.style.transition =
                "transform 2000ms ease-in-out";

            trackRef.current.style.transform =
                `translateX(-${currentIndex * 404}px)`;
        }
    };



    useEffect(() => {
        const timer = setInterval(() => {

            setIsAnimating(true);
            setCurrentIndex((prev) => (prev + 1));

            setTimeout(() => {
                setIsAnimating(false);
            } , 2500);

        } , 5500);

        return() => {
            clearInterval(timer);
        }
    } , [timerKey]);


    useEffect(() => {
        if (currentIndex === 7 || currentIndex === 2) {

            const timer = setTimeout(() => {

                trackRef.current.style.transition = "none";
                setDisableTransition(true);

                setCurrentIndex(currentIndex === 7 ? 3 : 6);

                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        trackRef.current.style.transition = "";
                        setDisableTransition(false);
                    });
                });

            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [currentIndex]);


    return (
        <div className={`${dosis.className} w-full h-240 flex justify-center items-center my-15 overflow-hidden`}>

            <div className="flex flex-col mb-20 w-full h-full flex items-center pt-20">
                <h4 data-reveal="slideUp" className="text-[#EF6024] text-lg font-bold mb-[10px] text-[18px]">Testimonials!</h4>
                <h2 data-reveal="slideUp" className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] font-bold leading-[50px] xl:leading-[72px] mb-[25px] whitespace-nowrap text-center">What Do Parents<br/>Say About Us!</h2>
                <p data-reveal="slideUp" className="text-[#5F5F5F] text-sm sm:text-md xl:text-xl mb-[30px] whitespace-nowrap text-center">Kindergarten is an early childhood educational environment where most <br/>young children engage in foundational learning experiences.</p>


                <div className="relative overflow-hidden h-140 mt-6 w-106 md:w-208 xl:w-307 px-4"
                        onPointerDown={handleDragStart}
                        onPointerMove={handleDragMove}
                        onPointerUp={handleDragEnd}
                        onPointerLeave={handleDragEnd}>

                    <div ref={trackRef} className={`flex gap-6 py-3 px-2 ${ disableTransition ? "" : "transition-transform duration-2000 ease-in-out" }`}
                            style={{
                                transform : `translateX(-${currentIndex * 404}px)`
                            }}>

                        {[...cardContent.slice(-3) , ...cardContent , ...cardContent.slice(0 , 3)].map((card , index) => (

                            <div key={index} className="shrink-0">
                                <Card3
                                    bgImg={card.bgImg}
                                    faceImg={card.faceImg}
                                    name={card.name}
                                    designation={card.designation} />
                            </div>
                        ))}

                    </div>


                    <button disabled={isAnimating} onClick={prevSlide} className={`absolute left-2 top-45 z-100 h-12 w-12 rounded-2xl cursor-pointer flex items-center justify-center bg-white duration-400 hover:bg-[#F9B001] text-black hover:text-white`}>
                        <ArrowLeft size={30} className=""/>
                    </button>
                                
                    <button disabled={isAnimating} onClick={nextSlide} className={`absolute right-2 top-45 z-100 h-12 w-12 rounded-2xl cursor-pointer flex items-center justify-center bg-white duration-400 hover:bg-[#F9B001] text-black hover:text-white`}>
                        <ArrowRight size={30} className=""/>
                    </button>

                    <div className="flex justify-center gap-2 mt-12">
                        {cardContent.map((card , index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    if(isAnimating) return;

                                    setIsAnimating(true);
                                    setCurrentIndex(index+3);
                                    setTimerKey((prev) => prev + 1);

                                    setTimeout(() => {
                                        setIsAnimating(false);
                                    } , 2000);
                                }}
                                disabled={isAnimating}
                                className={`h-2 w-2 rounded-full cursor-pointer transition-all duration-500 
                                    ${(currentIndex - 3 + 4) % 4 === index
                                        ? "bg-[#EF6024] shadow-[0_0_0px_4px_rgba(239,96,36,0.45)]"
                                        : "bg-gray-300"
                                    }`} />
                        ))}
                    </div>

                </div>
                

            </div>

        </div>
    )
}