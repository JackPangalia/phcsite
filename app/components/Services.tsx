import Image from "next/image";
import { SERVICES } from "./serviceData";

export function Services() {
  return (
    <section id="services" className="bg-white py-24 md:py-32">
      <div className="section container-px">
        <p className="eyebrow mb-5">Our Services</p>
        <h2 className="h-display text-ink text-4xl sm:text-5xl md:text-6xl max-w-3xl">
          Year-round curb<br />appeal & protection
        </h2>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s) => (
            <article
              key={s.title}
              className="group bg-white border border-stone-100 hover:shadow-xl transition-shadow"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display font-bold uppercase tracking-wide text-ink text-sm mb-3">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink/70">{s.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
