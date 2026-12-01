import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Experience from '@/components/sections/Experience';
import Hero from '@/components/sections/hero/Hero';
import Impact from '@/components/sections/Impact';
import Projects from '@/components/sections/projects/Projects';
import Skills from '@/components/sections/Skills';
import Testimonials from '@/components/sections/Testimonials';
import TrustMarquee from '@/components/sections/TrustMarquee';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <About />
      <Impact />
      <Experience />
      <Projects />
      <Skills />
      <Testimonials />
      <Contact />
    </>
  );
}
