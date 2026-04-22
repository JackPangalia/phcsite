import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { SERVICES } from "../components/serviceData";

export const metadata: Metadata = {
  title: "Services | Powerhouse Exteriors",
  description:
    "Explore exterior cleaning, roof care, concrete sealing, and outdoor track lighting services from Powerhouse Exteriors.",
};

export default function ServicesPage() {
  return (
    <>
      <Header currentPage="services" theme="solid" />
      <main className="bg-white">
        <section className="border-b border-stone-100 bg-stone-50 pt-32 pb-20 md:pt-40 md:pb-24">
          <div className="section container-px">
            <p className="eyebrow mb-5">What We Do</p>
            <h1 className="h-display text-ink text-5xl md:text-6xl">Our Services</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/70">
              Complete exterior cleaning and outdoor lighting services designed
              to protect, refresh, and transform your property year-round.
            </p>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="section container-px space-y-20 md:space-y-24">
            {SERVICES.map((service, index) => {
              const reverse = index % 2 === 1;

              return (
                <article
                  key={service.title}
                  className={`grid items-center gap-10 md:gap-14 lg:gap-20 lg:grid-cols-2 ${
                    reverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative mx-auto w-full max-w-[440px] overflow-hidden bg-stone-100">
                    <div className="relative aspect-[1.12/1]">
                      <Image
                        src={service.image}
                        alt={service.detailTitle ?? service.title}
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="max-w-[420px]">
                    <h2 className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-ink md:text-[2.55rem]">
                      {service.detailTitle ?? service.title}
                    </h2>
                    <p className="mt-4 text-[15px] leading-7 text-ink/70">
                      {service.detailCopy}
                    </p>

                    <ul className="mt-7 space-y-3">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-3 text-sm leading-relaxed text-ink/80"
                        >
                          <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-gold" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <Link href="/#contact" className="btn-gold mt-8">
                      Get a Quote <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
