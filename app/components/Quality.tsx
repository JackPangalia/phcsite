import Image from "next/image";
import { ArrowRight, Award, Leaf, ShieldCheck } from "lucide-react";

const POINTS = [
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    copy:
      "Fully licensed, insured, and WorkSafeBC compliant. Your property is in safe hands.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    copy:
      "Eco-friendly products with meticulous cleanup. We respect your property and the environment.",
  },
  {
    icon: Award,
    title: "Certified Pros",
    copy:
      "Celebright-trained lighting specialists ready for residential, commercial, and strata projects.",
  },
];

export function Quality() {
  return (
    <section id="about" className="bg-stone-50 py-24 md:py-32">
      <div className="section container-px grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        <div>
          <p className="eyebrow mb-5">Why Choose Us</p>
          <h2 className="h-display text-ink text-4xl sm:text-5xl md:text-6xl">
            Quality built into<br />every step
          </h2>
          <p className="mt-8 text-ink/70 max-w-md leading-relaxed">
            We&apos;re a high-standards team that treats your property like our own.
            From discreet cable routing to soft-wash chemistry that&apos;s tough on grime
            and gentle on finishes.
          </p>

          <ul className="mt-10 space-y-6">
            {POINTS.map(({ icon: Icon, title, copy }) => (
              <li key={title} className="flex gap-4">
                <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-stone-100 rounded-sm">
                  <Icon className="w-4 h-4 text-gold" />
                </span>
                <div>
                  <h3 className="font-display font-bold uppercase tracking-wide text-ink text-sm">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm text-ink/70 leading-relaxed max-w-sm">
                    {copy}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <a href="#contact" className="btn-gold mt-12">
            Book a Free Estimate <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src="/images/hero-home.png"
              alt="Elegant home at dusk with accent lighting"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-0 lg:-right-6 bg-gold text-white p-7 w-48 shadow-xl">
            <div className="font-display font-bold text-4xl leading-none">10+</div>
            <div className="mt-2 text-[11px] uppercase tracking-widest font-semibold">
              Year Product<br />Warranty
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
