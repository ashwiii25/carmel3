import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Departments from "@/components/sections/Departments";
import Services from "@/components/sections/Services";
import Doctors from "@/components/sections/Doctors";
import Emergency from "@/components/sections/Emergency";
import Experience from "@/components/sections/Experience";
import Accreditations from "@/components/sections/Accreditations";
import Testimonials from "@/components/sections/Testimonials";
import News from "@/components/sections/News";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex-1 w-full">
      <Hero />
      <About />
      <Experience />
      <Accreditations />
      <Departments />
      <Services />
      <Doctors />
      <Testimonials />
      <News />
      <Emergency />
      <Contact />
    </main>
  );
}