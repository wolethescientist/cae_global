import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Proposal } from "@/components/sections/Proposal";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import { Benefits } from "@/components/sections/Benefits";
import { Fleet } from "@/components/sections/Fleet";
import { Timeline } from "@/components/sections/Timeline";
import { CTA } from "@/components/sections/CTA";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main id="home" className="scroll-smooth">
      <Navbar />
      <Hero />
      <Proposal />
      <Stats />
      <About />
      <Benefits />
      <Fleet />
      <Timeline />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}
