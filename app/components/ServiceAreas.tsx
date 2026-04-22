import { MapPin } from "lucide-react";

const AREAS = [
  "Vancouver",
  "North Vancouver",
  "West Vancouver",
  "Burnaby",
  "Abbotsford",
  "Langley",
  "White Rock",
  "Richmond",
  "Surrey",
  "Coquitlam",
  "Maple Ridge",
  "Delta",
  "New Westminster",
  "Port Moody",
];

export function ServiceAreas() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="section container-px text-center">
        <p className="eyebrow mb-5">Service Areas</p>
        <h2 className="h-display text-ink text-3xl sm:text-4xl md:text-5xl max-w-3xl mx-auto">
          Proudly serving Vancouver<br />& surrounding areas
        </h2>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 max-w-5xl mx-auto">
          {AREAS.map((area) => (
            <div
              key={area}
              className="border border-stone-100 bg-white px-4 py-4 flex items-center gap-2 text-sm text-ink/80 hover:border-gold transition-colors"
            >
              <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
              <span className="text-left leading-tight">{area}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
