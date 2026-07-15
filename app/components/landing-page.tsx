import { Hero } from "./hero";
import { Pillars } from "./pillars";
import { Services } from "./services";
import { Stats } from "./stats";
import { Process } from "./process";
import { Cta } from "./cta";
import { Footer } from "./footer";

export function LandingPage() {
  return (
    <>
      <Hero />
      <Pillars />
      <Services />
      <Stats />
      <Process />
      <Cta />
      <Footer />
    </>
  );
}
