import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Work from '@/components/sections/Work';
import Process from '@/components/sections/Process';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';
import Marquee from '@/components/Marquee';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Marquee />
      <Services />
      <Work />
      <Process />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
