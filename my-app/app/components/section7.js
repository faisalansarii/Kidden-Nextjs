import { Dosis } from 'next/font/google';
import Card4 from './card4';

const dosis = Dosis({
  subsets: ['latin'] ,
});


export default function Section7() {

    const cardContent = [
        {
            img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-1.jpg" ,
            name : "Stephen Miller" ,
            designation : "Literacy Teacher"
        } ,
        {
            img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-3.jpg" ,
            name : "Abraham McGraw" ,
            designation : "Preschoold Teacher"
        } ,
        {
            img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-2.jpg" ,
            name : "Fiorella Ibáñez" ,
            designation : "Music Teacher"
        } ,
        {
            img : "https://wp.dynamiclayers.net/kidden/wp-content/uploads/sites/32/2024/08/team-4.jpg" ,
            name : "Scott Gonzalez" ,
            designation : "Learning Teacher"
        } ,
    ]


    const delay = 0;

    return (
        <div className={`${dosis.className} bg-[#F0EFEB] w-full h-540 sm:h-320 md:h-340 lg:h-240 flex justify-center items-center py-20 overflow-hidden`}>

            <div className="flex flex-col mb-20 w-full h-full flex items-center pt-20 bg-[#F0EFEB]">
                <h4 data-reveal="slideUp" className="text-[#EF6024] text-lg font-bold mb-[10px] text-[18px]">Learning Is An Adventure!</h4>
                <h2 data-reveal="slideUp" className="text-[#343434] text-[40px] sm:text-[50px] xl:text-[62px] font-bold leading-[50px] xl:leading-[72px] mb-[25px] whitespace-nowrap text-center">Enrol Your Child In<br/>A Session Now!</h2>
                <p data-reveal="slideUp" className="text-[#5F5F5F] text-sm sm:text-md xl:text-xl mb-[30px] sm:whitespace-nowrap text-center px-2 sm:px-0">Kindergarten is an early childhood educational environment where most <br className="hidden min-[420px]:block" />young children engage in foundational learning experiences.</p>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

                    {cardContent.map((card , index) => (
                        <div key={index}>
                            <Card4 
                                dataReveal="slideUp"
                                dataDelay={`${index * 0.3}s`}
                                img = {card.img}
                                name = {card.name}
                                designation = {card.designation}/>
                        </div>
                    ))}

                </div>

            </div>

        </div>
    )
}