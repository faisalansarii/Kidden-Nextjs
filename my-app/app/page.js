import Image from "next/image";

import Section1 from "./components/section1"
import Section2 from "./components/section2"
import Section3 from "./components/section3"

import Section5 from "./components/section5"
import Section6 from "./components/section6"
import Section7 from "./components/section7"
import Section10 from "./components/section10"



export default function Home() {
  return (
        <main>
            <Section1 />
            <Section2 />
            <Section3 />

            <Section5 />
            <Section6 />
            <Section7 />
            <Section10 />
        </main>
  );
}
