import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Specialties } from "@/components/sections/Specialties";
import { Projects } from "@/components/sections/Projects";
import { Technologies } from "@/components/sections/Technologies";
import { ResultsAndCTA } from "@/components/sections/ResultsAndCTA";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col pt-10">
      <Header />

      <main className="flex-1">
        <Hero />
        <About />
        <Specialties />
        <Projects />
        <Technologies />
        <ResultsAndCTA />
      </main>

      <Footer />
    </div>
  );
}
