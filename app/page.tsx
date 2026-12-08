
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Programmes from "@/components/programmes";
import Yoga from "@/components/yoga";
import Gallery from "@/components/gallery";
import Admissions from "@/components/admission";
import Contact from "@/components/contacts";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Programmes />
        <Yoga />
        <Gallery />
        <Admissions />
        <Contact />
      </main>
    </>
  );
}
