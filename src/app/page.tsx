import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Specialties } from "@/components/sections/specialties";
import { Reviews } from "@/components/sections/reviews";
import { Pricing } from "@/components/sections/pricing";
import { Education } from "@/components/sections/education";
import { Schedule } from "@/components/sections/schedule";
import { Contact } from "@/components/sections/contact";
import { DoctolibCTA } from "@/components/sections/doctolib-cta";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Specialties />
        <Reviews />
        <Pricing />
        <Education />
        <Schedule />
        <Contact />
        <DoctolibCTA />
      </main>
      <Footer />
    </>
  );
}
