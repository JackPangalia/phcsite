import { ArrowRight } from "lucide-react";

export function CallToAction() {
  return (
    <section id="contact" className="bg-ink-900 bg-[#0E0E0E] py-28 md:py-36">
      <div className="section container-px text-center">
        <h2 className="h-display text-white text-4xl sm:text-5xl md:text-6xl max-w-3xl mx-auto">
          Ready to power up<br />
          your <span className="text-gold">curb appeal?</span>
        </h2>
        <p className="mt-6 text-white/70 max-w-xl mx-auto leading-relaxed">
          Get a free estimate for exterior cleaning, lighting installation, or a
          complete property refresh.
        </p>
        <a href="mailto:info@powerhouseexteriors.ca" className="btn-gold mt-10">
          Get in Touch <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
