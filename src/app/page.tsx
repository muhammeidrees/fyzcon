import { Hero } from "@/components/sections/Hero";
import { FinancialHealthHook } from "@/components/sections/FinancialHealthHook";
import { Services } from "@/components/sections/Services";
import { WhyFyzcon } from "@/components/sections/WhyFyzcon";
import { About } from "@/components/sections/About";
import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { Process } from "@/components/sections/Process";
import { Trust } from "@/components/sections/Trust";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blog } from "@/components/sections/Blog";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <FinancialHealthHook />
      <Services />
      <WhyFyzcon />
      <About />
      <WhoWeServe />
      <Process />
      <Trust />
      <Testimonials />
      <Blog />
      <FAQ />
      <Contact />
    </>
  );
}
