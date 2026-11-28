import { MotionConfig } from "framer-motion";
import { Hero } from "@/components/hero";
import { ScrollProgress } from "@/components/motion";
import { About, Contact, Experience, Faq, Footer, Process, Services, Stats } from "@/components/sections";
import { SiteHeader } from "@/components/site-header";
import { Work } from "@/components/work";

export default function App() {
  return (
    // reducedMotion="user" turns transform animations off for visitors who ask for less motion.
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Work />
        <Stats />
        <Services />
        <Process />
        <Experience />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
