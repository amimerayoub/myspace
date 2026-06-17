import { About } from "./components/About/About";
import { BackgroundSystem } from "./components/ui/BackgroundSystem";
import { Hero } from "./components/Hero/Hero";
import { Navbar } from "./components/Navbar/Navbar";
import { Projects } from "./components/Projects/Projects";
import { Skills } from "./components/Skills/Skills";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#000000] text-[#FFFFFF]">
      <BackgroundSystem />
      <Navbar />
      <div className="relative z-10">
        <Hero />
        <Projects />
        <Skills />
        <About />
      </div>
    </main>
  );
}
