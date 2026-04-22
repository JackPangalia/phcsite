import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden">
      <Image
        src="/images/hero-home.png"
        alt="Luxury home at dusk with warm outdoor lighting"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30" />

      <div className="relative z-10 section container-px pt-40 pb-24 min-h-[100svh] flex flex-col justify-center">
        <p className="eyebrow mb-6">Commercial · Residential · Strata</p>
        <h1 className="h-display text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl max-w-5xl">
          Power up your<br />
          <span className="text-gold">property</span>
        </h1>
        <p className="mt-8 max-w-xl text-white/80 text-base md:text-lg leading-relaxed">
          Vancouver&apos;s premier outdoor track lighting and professional exterior
          cleaning services. Invisible by day, brilliant by night.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="#contact" className="btn-gold">
            Book a Free Estimate <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#services" className="btn-outline">
            Our Services
          </a>
        </div>
      </div>
    </section>
  );
}
