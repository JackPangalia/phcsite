import { CallToAction } from "./components/CallToAction";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Quality } from "./components/Quality";
import { ServiceAreas } from "./components/ServiceAreas";
import { Services } from "./components/Services";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Quality />
        <ServiceAreas />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
