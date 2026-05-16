import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Speaking from "@/components/sections/Speaking";
import Services from "@/components/sections/Services";
import Articles from "@/components/sections/Articles";
import Onchain from "@/components/sections/Onchain";
import Testimonials from "@/components/sections/Testimonials";
import CursorGlow from "@/components/ui/CursorGlow";

export default function Home() {
  return (
    <main className="relative bg-ink min-h-screen overflow-x-hidden">
      <CursorGlow />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Speaking />
      <Services />
      <Articles />
      <Onchain />
      <Testimonials />
      <Footer />
    </main>
  );
}
